/*
 * Vencord, a modification for Discord's desktop app
 * Copyright (c) 2026 UTCANOSIk
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/

import * as DataStore from "@api/DataStore";
import { showNotification } from "@api/Notifications";
import { ClockIcon } from "@components/Icons";
import { Logger } from "@utils/Logger";
import type { Message } from "@vencord/discord-types";
import { MessageActions, showToast } from "@webpack/common";

const STORAGE_KEY = "MessageReminders";
const MAX_CONTENT_LENGTH = 300;
const MAX_TIMEOUT = 2_147_483_647;
const MISSED_THRESHOLD = 60_000;

const logger = new Logger("MessageReminders");

export interface Reminder {
    id: string;
    messageId: string;
    channelId: string;
    authorName: string;
    content: string;
    dueAt: number;
}

export interface ReminderTarget {
    messageId: string;
    channelId: string;
    authorName: string;
    content: string;
}

interface StoredState {
    version: 1;
    reminders: Reminder[];
}

let reminders: Reminder[] = [];
let loadPromise: Promise<void> | null = null;
let running = false;
let saveQueue: Promise<void> = Promise.resolve();

const timers = new Map<string, ReturnType<typeof setTimeout>>();
const listeners = new Set<() => void>();

function emit() {
    for (const listener of listeners) {
        try {
            listener();
        } catch (e) {
            logger.error("Reminder listener failed", e);
        }
    }
}

export function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}

export function getReminders() {
    return [...reminders].sort((a, b) => a.dueAt - b.dueAt);
}

export function formatDueTime(dueAt: number) {
    return new Date(dueAt).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short"
    });
}

function truncate(text: string) {
    if (text.length <= MAX_CONTENT_LENGTH) return text;
    return text.slice(0, MAX_CONTENT_LENGTH - 1).trimEnd() + "…";
}

function getAuthorName(message: Message) {
    return message.author?.globalName || message.author?.username || "Unknown user";
}

function getContentPreview(message: Message) {
    const content = message.content?.trim();
    if (content) return truncate(content);

    const attachments = message.attachments
        ?.map(attachment => attachment.filename)
        .filter(Boolean);

    if (attachments?.length) {
        return truncate(`[Attachment] ${attachments.join(", ")}`);
    }

    return "[No text content]";
}

export function getReminderTarget(message: Message): ReminderTarget | null {
    if (!message?.id || !message.channel_id) return null;

    return {
        messageId: message.id,
        channelId: message.channel_id,
        authorName: getAuthorName(message),
        content: getContentPreview(message)
    };
}

function createId() {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function isReminder(value: unknown): value is Reminder {
    if (!value || typeof value !== "object") return false;

    const reminder = value as Partial<Reminder>;
    return typeof reminder.id === "string"
        && typeof reminder.messageId === "string"
        && typeof reminder.channelId === "string"
        && typeof reminder.authorName === "string"
        && typeof reminder.content === "string"
        && typeof reminder.dueAt === "number"
        && Number.isFinite(reminder.dueAt);
}

function normalizeState(value: unknown) {
    if (!value || typeof value !== "object") return [];

    const stored = value as Partial<StoredState>;
    if (!Array.isArray(stored.reminders)) return [];

    const byMessageId = new Map<string, Reminder>();
    for (const reminder of stored.reminders) {
        if (!isReminder(reminder)) continue;

        const existing = byMessageId.get(reminder.messageId);
        if (!existing || existing.dueAt < reminder.dueAt) {
            byMessageId.set(reminder.messageId, reminder);
        }
    }

    return [...byMessageId.values()].sort((a, b) => a.dueAt - b.dueAt);
}

async function ensureLoaded() {
    if (!loadPromise) {
        loadPromise = (async () => {
            try {
                const stored = await DataStore.get<StoredState>(STORAGE_KEY);
                reminders = normalizeState(stored);
            } catch (e) {
                logger.error("Failed to load reminders", e);
                reminders = [];
            }
        })();
    }

    try {
        await loadPromise;
    } catch {
        loadPromise = null;
        throw new Error("Failed to load reminders");
    }
}

function persist() {
    const data: StoredState = {
        version: 1,
        reminders: reminders.map(reminder => ({ ...reminder }))
    };

    saveQueue = saveQueue
        .catch(() => { })
        .then(() => DataStore.set(STORAGE_KEY, data))
        .catch(e => logger.error("Failed to save reminders", e));

    return saveQueue;
}

function clearTimer(id: string) {
    const timer = timers.get(id);
    if (timer === undefined) return;

    clearTimeout(timer);
    timers.delete(id);
}

function schedule(reminder: Reminder) {
    if (!running) return;

    clearTimer(reminder.id);

    const delay = reminder.dueAt - Date.now();
    if (delay <= 0) {
        void fireReminder(reminder.id);
        return;
    }

    const timer = setTimeout(() => {
        timers.delete(reminder.id);

        if (!running) return;

        const current = reminders.find(item => item.id === reminder.id);
        if (!current) return;

        if (current.dueAt <= Date.now()) {
            void fireReminder(current.id);
        } else {
            schedule(current);
        }
    }, Math.min(delay, MAX_TIMEOUT));

    timers.set(reminder.id, timer);
}

function jumpToMessage(reminder: Reminder) {
    try {
        MessageActions.jumpToMessage({
            channelId: reminder.channelId,
            messageId: reminder.messageId,
            flash: true,
            jumpType: "INSTANT"
        });
    } catch (e) {
        logger.error("Failed to jump to reminded message", e);
    }
}

function showReminderNotification(reminder: Reminder, missed: boolean) {
    const title = `${missed ? "Missed reminder" : "Reminder"} from ${reminder.authorName}`;

    try {
        showNotification({
            title,
            body: reminder.content,
            noPersist: true,
            onClick: () => jumpToMessage(reminder)
        });
    } catch (e) {
        logger.error("Failed to show reminder notification", e);
    }
}

async function fireReminder(id: string) {
    const index = reminders.findIndex(reminder => reminder.id === id);
    if (index === -1) return;

    const [reminder] = reminders.splice(index, 1);
    await persist();
    emit();

    if (running) {
        try {
            showReminderNotification(reminder, Date.now() - reminder.dueAt > MISSED_THRESHOLD);
        } catch (e) {
            logger.error("Failed to show reminder notification, re-adding reminder", e);
            reminders.push(reminder);
            await persist();
            emit();
            schedule(reminder);
        }
    }
}

export function startReminderService() {
    if (running) return;
    running = true;

    ensureLoaded()
        .then(() => {
            if (!running) return;

            const now = Date.now();
            const due = reminders.filter(reminder => reminder.dueAt <= now);
            reminders = reminders.filter(reminder => reminder.dueAt > now);

            if (due.length) {
                void persist();
                for (const reminder of due) {
                    showReminderNotification(reminder, true);
                }
            }

            emit();

            for (const reminder of reminders) {
                schedule(reminder);
            }
        })
        .catch(e => logger.error("Failed to start reminder service", e));
}

export function stopReminderService() {
    running = false;

    for (const timer of timers.values()) {
        clearTimeout(timer);
    }
    timers.clear();
}

export async function addReminder(target: ReminderTarget, dueAt: Date): Promise<boolean> {
    await ensureLoaded();

    if (!running) return false;

    const due = dueAt.getTime();
    if (!Number.isFinite(due) || due <= Date.now()) return false;

    for (const reminder of reminders) {
        if (reminder.messageId === target.messageId) {
            clearTimer(reminder.id);
        }
    }

    reminders = reminders.filter(reminder => reminder.messageId !== target.messageId);

    const reminder: Reminder = {
        id: createId(),
        messageId: target.messageId,
        channelId: target.channelId,
        authorName: target.authorName,
        content: target.content,
        dueAt: due
    };

    reminders.push(reminder);
    await persist();
    emit();
    schedule(reminder);

    showToast({
        text: `Reminder set for ${formatDueTime(due)}`,
        variant: "success",
        icon: ClockIcon,
        iconColor: "var(--text-default)"
    });

    return true;
}

export async function cancelReminder(id: string) {
    await ensureLoaded();

    const index = reminders.findIndex(reminder => reminder.id === id);
    if (index === -1) return;

    reminders.splice(index, 1);
    clearTimer(id);
    await persist();
    emit();
}
