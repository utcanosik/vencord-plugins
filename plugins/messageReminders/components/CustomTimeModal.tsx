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

import "../styles.css";

import { Heading } from "@components/Heading";
import { Margins } from "@components/margins";
import { Paragraph } from "@components/Paragraph";
import { getTheme, Theme } from "@utils/discord";
import type { RenderModalProps } from "@vencord/discord-types";
import { Modal, openModal, useState } from "@webpack/common";
import type { KeyboardEvent } from "react";

import { addReminder, type ReminderTarget } from "../store";

const DEFAULT_OFFSET = 60 * 60 * 1000;

function toInputValue(date: Date) {
    const pad = (value: number) => String(value).padStart(2, "0");

    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function openCustomTimeModal(target: ReminderTarget) {
    openModal(modalProps => (
        <CustomTimeModal modalProps={modalProps} target={target} />
    ));
}

function CustomTimeModal({ modalProps, target }: { modalProps: RenderModalProps; target: ReminderTarget; }) {
    const [value, setValue] = useState(() => toInputValue(new Date(Date.now() + DEFAULT_OFFSET)));

    const dueAt = value ? new Date(value).getTime() : NaN;
    const error = !value
        ? "Choose a date and time."
        : Number.isNaN(dueAt)
            ? "Invalid date or time."
            : dueAt <= Date.now()
                ? "Choose a time in the future."
                : undefined;

    function submit() {
        if (error) return;

        void addReminder(target, new Date(dueAt));
        modalProps.onClose();
    }

    function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
        if (event.key === "Enter") {
            event.preventDefault();
            submit();
        }
    }

    return (
        <Modal
            {...modalProps}
            title="Remind Me"
            subtitle="Set a local reminder for this message."
            actions={[
                {
                    text: "Cancel",
                    variant: "secondary",
                    onClick: modalProps.onClose
                },
                {
                    text: "Set Reminder",
                    variant: "primary",
                    onClick: submit,
                    disabled: Boolean(error)
                }
            ]}
            notice={error ? { message: error, type: "critical" } : undefined}
        >
            <Heading className={Margins.bottom8}>Date and time</Heading>

            <input
                className="vc-reminders-date-input"
                type="datetime-local"
                value={value}
                onChange={event => setValue(event.currentTarget.value)}
                onKeyDown={onKeyDown}
                style={{ colorScheme: getTheme() === Theme.Light ? "light" : "dark" }}
            />

            <Paragraph className={Margins.top8} style={{ opacity: 0.7 }}>
                Local time. The reminder fires while Vesktop is running. If Vesktop was closed, it will be shown on the next launch.
            </Paragraph>
        </Modal>
    );
}
