/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { Devs } from "@utils/constants";
import definePlugin from "@utils/types";

import { MutualServersTab } from "./components/MutualServersTab";

export default definePlugin({
    name: "MutualServers+",
    description: "View mutual servers with a user in their profile",
    tags: ["Servers", "Utility", "Appearance"],
    authors: [Devs.Ven],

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
