/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import "@plugins/mutualServersPlus/styles.css";

import { Card } from "@components/Card";
import { Flex } from "@components/Flex";
import { Heading } from "@components/Heading";
import { Text } from "@components/Text";
import { classes } from "@utils/misc";
import {
    IconUtils,
    NavigationRouter,
    UserProfileStore,
    useState,
    useStateFromStores,
} from "@webpack/common";

interface MutualGuild {
    guild: {
        id: string;
        name: string;
        icon?: string | null;
        iconHash?: string | null;
        features?: Set<string>;
    };
    nick: string | null;
}

function getGuildAcronym(name: string): string {
    return name
        .replaceAll("'s ", " ")
        .replace(/\w+/g, m => m[0])
        .replace(/\s/g, "");
}

export function MutualServersTab({ userId }: { userId: string }) {
    const [selectedGuildId, setSelectedGuildId] = useState<string | null>(null);

    const mutualGuilds = useStateFromStores(
        [UserProfileStore],
        () => UserProfileStore.getMutualGuilds(userId) as MutualGuild[] | undefined
    );

    const handleGuildClick = (guildId: string) => {
        NavigationRouter.transitionToGuild(guildId);
    };

    const getGuildIconUrl = (guild: MutualGuild["guild"]) => {
        if (!guild.icon) return null;
        return IconUtils.getGuildIconURL({
            id: guild.id,
            icon: guild.icon,
            size: 40,
            canAnimate: guild.features?.has("ANIMATED_ICON")
        });
    };

    if (!mutualGuilds || mutualGuilds.length === 0) {
        return (
            <Flex
                className="ms-empty-state"
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                style={{ minHeight: 200, padding: 24 }}
            >
                <div className="ms-empty-icon" style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--background-modifier-accent)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", fontSize: 24 }}>
                    👥
                </div>
                <Heading className="ms-empty-title" tag="h4" style={{ marginTop: 16 }}>
                    No Mutual Servers
                </Heading>
                <Text className="ms-empty-text" size="md" defaultColor={false} style={{ color: "var(--text-muted)" }}>
                    You don't share any servers with this user.
                </Text>
            </Flex>
        );
    }

    return (
        <Flex
            className="ms-container"
            flexDirection="column"
            style={{ gap: 12, padding: 16 }}
        >
            {mutualGuilds.map(mutualGuild => {
                const { guild, nick } = mutualGuild;
                const iconUrl = getGuildIconUrl(guild);
                const isSelected = selectedGuildId === guild.id;

                return (
                    <Card
                        key={guild.id}
                        className={`ms-server-card ${isSelected ? "ms-selected" : ""}`}
                        onClick={() => {
                            setSelectedGuildId(guild.id);
                            handleGuildClick(guild.id);
                        }}
                        style={{
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            padding: "8px 12px",
                            transition: "background-color 0.1s ease",
                        }}
                    >
                        {iconUrl
                            ? <img
                                className="ms-guild-icon"
                                src={iconUrl}
                                alt=""
                                style={{ width: 40, height: 40, borderRadius: "50%", flexShrink: 0 }}
                            />
                            : <div
                                className={classes("ms-guild-icon", "ms-guild-acronym")}
                                aria-hidden={true}
                                style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--background-modifier-accent)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-normal)", fontWeight: 600, fontSize: 14, flexShrink: 0 }}
                            >
                                {getGuildAcronym(guild.name)}
                            </div>
                        }
                        <Flex flexDirection="column" style={{ minWidth: 0, flex: 1 }}>
                            <Heading
                                className="ms-guild-name"
                                tag="h5"
                                style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
                            >
                                {guild.name}
                            </Heading>
                            {nick && (
                                <Text
                                    className="ms-guild-nick"
                                    size="xs"
                                    defaultColor={false}
                                    style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "var(--text-muted)" }}
                                >
                                    Nickname: {nick}
                                </Text>
                            )}
                        </Flex>
                    </Card>
                );
            })}
        </Flex>
    );
}
