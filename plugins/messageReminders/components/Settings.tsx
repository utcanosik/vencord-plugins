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

import { Button } from "@components/Button";
import { Card } from "@components/Card";
import { Flex } from "@components/Flex";
import { Heading } from "@components/Heading";
import { DeleteIcon } from "@components/Icons";
import { Margins } from "@components/margins";
import { Paragraph } from "@components/Paragraph";
import { useEffect, useState } from "@webpack/common";

import { cancelReminder, formatDueTime, getReminders, subscribe } from "../store";

export function RemindersSettings() {
    const [items, setItems] = useState(() => getReminders());

    useEffect(() => subscribe(() => setItems(getReminders())), []);

    return (
        <section className={Margins.top8}>
            <Heading tag="h4">Active Reminders</Heading>

            <Paragraph className={Margins.top8} style={{ opacity: 0.7 }}>
                {items.length === 0
                    ? "No active reminders. Right-click a message and choose Remind Me to create one."
                    : `${items.length} active reminder${items.length === 1 ? "" : "s"}.`}
            </Paragraph>

            {items.length > 0 && (
                <Flex flexDirection="column" gap="0.5em" className={Margins.top8}>
                    {items.map(reminder => (
                        <Card key={reminder.id}>
                            <Flex alignItems="flex-start" justifyContent="space-between" gap="1em">
                                <div style={{ minWidth: 0 }}>
                                    <Paragraph size="md" weight="medium">{reminder.authorName}</Paragraph>
                                    <Paragraph size="sm" style={{ opacity: 0.75 }}>
                                        {formatDueTime(reminder.dueAt)}
                                    </Paragraph>
                                    <Paragraph
                                        size="sm"
                                        style={{
                                            marginTop: 4,
                                            opacity: 0.9,
                                            whiteSpace: "pre-wrap",
                                            overflowWrap: "anywhere"
                                        }}
                                    >
                                        {reminder.content}
                                    </Paragraph>
                                </div>

                                <Button
                                    variant="dangerSecondary"
                                    size="iconOnly"
                                    title="Cancel reminder"
                                    aria-label="Cancel reminder"
                                    style={{ flexShrink: 0 }}
                                    onClick={() => void cancelReminder(reminder.id)}
                                >
                                    <DeleteIcon height={20} width={20} />
                                </Button>
                            </Flex>
                        </Card>
                    ))}
                </Flex>
            )}
        </section>
    );
}
