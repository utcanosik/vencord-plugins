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

import { findGroupChildrenByChildId, type NavContextMenuPatchCallback } from "@api/ContextMenu";
import { ClockIcon } from "@components/Icons";
import type { Message } from "@vencord/discord-types";
import { Menu } from "@webpack/common";

import { openCustomTimeModal } from "./components/CustomTimeModal";
import { addReminder, getReminderTarget, type ReminderTarget } from "./store";

const MINUTE = 60_000;

function getTomorrowMorning() {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    date.setHours(9, 0, 0, 0);
    return date;
}

function createQuickReminder(target: ReminderTarget, dueAt: Date) {
    void addReminder(target, dueAt);
}

const messageContextMenuPatch: NavContextMenuPatchCallback = (children, props) => {
    const message: Message | undefined = props?.message;
    if (!message) return;

    const target = getReminderTarget(message);
    if (!target) return;

    const item = (
        <Menu.MenuItem
            id="vc-message-reminders"
            label="Remind Me"
            icon={ClockIcon}
        >
            <Menu.MenuItem
                id="vc-reminder-10-minutes"
                label="In 10 minutes"
                action={() => createQuickReminder(target, new Date(Date.now() + 10 * MINUTE))}
            />
            <Menu.MenuItem
                id="vc-reminder-1-hour"
                label="In 1 hour"
                action={() => createQuickReminder(target, new Date(Date.now() + 60 * MINUTE))}
            />
            <Menu.MenuItem
                id="vc-reminder-3-hours"
                label="In 3 hours"
                action={() => createQuickReminder(target, new Date(Date.now() + 180 * MINUTE))}
            />
            <Menu.MenuItem
                id="vc-reminder-tomorrow"
                label="Tomorrow at 09:00"
                action={() => createQuickReminder(target, getTomorrowMorning())}
            />
            <Menu.MenuSeparator />
            <Menu.MenuItem
                id="vc-reminder-custom"
                label="Custom time…"
                action={() => openCustomTimeModal(target)}
            />
        </Menu.MenuItem>
    );

    const group = findGroupChildrenByChildId("copy-text", children) ?? children;
    group.unshift(item);
};

export const contextMenus = {
    message: messageContextMenuPatch
};
