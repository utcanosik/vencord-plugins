/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 UTCANOSIk
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import definePlugin from "@utils/types";

import { MutualServersTab } from "./components/MutualServersTab";

const AUTHOR = { name: "UTCANOSIk", id: 0n };

export default definePlugin({
    name: "MutualServers+",
    description: "View mutual servers with a user in their profile",
    tags: ["Servers", "Utility", "Appearance"],
    authors: [AUTHOR],

    patches: [
        {
            find: 'type:"USER_PROFILE_MODAL_OPEN"',
            replacement: {
                match: /tabs:\s*\[([^\]]+)\]/,
                replace: match => {
                    const tabInsert = "$self.MutualServersTab,";
                    return match.replace("[", `[${tabInsert}`);
                }
            }
        }
    ],

    MutualServersTab,
});
