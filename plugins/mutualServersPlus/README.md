# MutualServers+

View mutual Discord servers with any user directly from their profile. Adds a **"Servers" tab** to user profiles showing shared servers with icons, names, and nicknames.

## Features

- **Profile tab integration** — "Servers" tab appears after "About Me" in user profiles
- **Mutual server list** — Fetches via Discord's official `UserProfileStore.getMutualGuilds()`
- **Server icons** — Animated icon support with fallback to guild acronym
- **Nickname display** — Shows user's nickname in each mutual server
- **One-click navigation** — Click any server to open it instantly
- **Empty state** — Friendly message when no mutual servers exist
- **Reactive updates** — List refreshes automatically when switching profiles
- **Privacy-respecting** — Only shows servers Discord already returns (no hidden servers)

## Installation

This plugin is part of the [VoidIndustries vencord-plugins](https://github.com/VoidIndustries/vencord-plugins) collection.

1. Clone the repository and run `pnpm build`
2. Enable **MutualServers+** in Vencord settings → Plugins

## Usage

1. Open any user's profile (right-click → Profile, or click avatar)
2. Click the **Servers** tab (after "About Me")
3. View all mutual servers with icons and nicknames
4. Click a server to navigate to it

## How It Works

- Uses Vencord's `UserProfileStore.getMutualGuilds(userId)` API
- This is Discord's official mutual guilds endpoint — no scraping, no self-bot behavior
- Only returns servers where both you and the target user are members
- Hidden/private servers are filtered by Discord server-side

## Permissions & Privacy

- **No additional network requests** — Uses existing Discord profile fetch
- **No data stored** — Purely reads from Discord's cache
- **Respects privacy settings** — Cannot see servers the user has hidden
- **No bypasses** — Works within Discord's standard mutual guilds API

## Compatibility

- Vencord (desktop/Vesktop)
- Works for friends, server members, DM participants
- Requires Vencord API: `UserProfileStore`, `NavigationRouter`, `IconUtils`

## License

GPL-3.0-or-later — see [LICENSE](../../LICENSE)

## Author

UTCANOSIk