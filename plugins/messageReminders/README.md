# MessageReminders

Set local reminders for Discord messages. Reminders persist across restarts, and clicking a notification opens the original message.

## Features

- **Context menu integration** — Right-click any message → "Remind Me"
- **Quick presets** — 10 minutes, 1 hour, 3 hours, tomorrow at 09:00
- **Custom time picker** — Choose any future date/time
- **Active reminders panel** — View all pending reminders in plugin settings
- **Persistence** — Reminders survive Vesktop/Vencord restarts
- **Notifications** — Desktop notifications with click-to-jump to original message
- **Missed reminders** — Shown on next launch if Vesktop was closed

## Installation

This plugin is part of the [VoidIndustries vencord-plugins](https://github.com/VoidIndustries/vencord-plugins) collection.

1. Clone the repository and run `pnpm build`
2. Enable **MessageReminders** in Vencord settings → Plugins

## Usage

1. Right-click any message in Discord
2. Select **Remind Me** from the context menu
3. Choose a preset or **Custom time…**
4. A toast confirms the reminder
5. Manage reminders in **Vencord Settings → MessageReminders**

## Settings

| Option | Description |
|--------|-------------|
| Active Reminders | List of all pending reminders with cancel buttons |

## Permissions & Privacy

- **No network requests** — Fully local
- **No message content stored** — Only message ID, channel ID, author name, and preview (truncated to 300 chars)
- **Data stored in Vencord's DataStore** — Local to your device
- **Respects Discord privacy** — Cannot access hidden/private servers

## Compatibility

- Vencord (desktop/Vesktop)
- Works in DMs, groups, and servers
- Requires Vencord API: `DataStore`, `Notifications`, `ContextMenu`, `Settings`

## License

GPL-3.0-or-later — see [LICENSE](../../LICENSE)

## Author

UTCANOSIk