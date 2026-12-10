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

import definePlugin from "@utils/types";

import { contextMenus } from "./contextMenu";
import { settings } from "./settings";
import { startReminderService, stopReminderService } from "./store";

const AUTHOR = { name: "UTCANOSIk", id: 0n };

export default definePlugin({
    name: "MessageReminders",
    description: "Set local reminders for messages. Reminders survive restarts, and clicking a notification opens the original message.",
    tags: ["Utility", "Notifications"],
    authors: [AUTHOR],

    settings,
    contextMenus,

    start: startReminderService,
    stop: stopReminderService
});
