/*
 * Vencord, a modification for Discord's desktop app
 * Copyright (c) 2025 VoidIndustries and contributors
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

const AUTHOR = { name: "__AUTHOR__", id: 0n };

export default definePlugin({
    name: "__NAME__",
    description: "TODO: describe __NAME__",
    tags: ["Utility"],
    authors: [AUTHOR],

    // A plugin can use `patches`, `commands`, `flux`, `contextMenus`,
    // `settings` (definePluginSettings) or `start()`/`stop()`.
    // Keep this template inert until you add real behaviour.
    start() {
        console.log("[__NAME__] started");
    },
    stop() {
        console.log("[__NAME__] stopped");
    }
});