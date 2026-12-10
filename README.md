# VoidIndustries Vencord Plugins

> Curated, privacy-respecting plugins for [Vencord](https://github.com/Vendicated/Vencord) — the Discord client modification for desktop and browser.

[![License: GPL-3.0-or-later](https://img.shields.io/badge/License-GPL--3.0-or-later-blue.svg)](LICENSE)
[![Node.js >= 22](https://img.shields.io/badge/Node.js-%3E%3D22-green.svg)](https://nodejs.org/)
[![pnpm](https://img.shields.io/badge/pnpm-%3E%3D8-orange.svg)](https://pnpm.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![Author](https://img.shields.io/badge/Author-UTCANOSIk-blue.svg)](https://github.com/UTCANOSIk)

## 📦 Plugins

| Plugin | Description | Category |
|--------|-------------|----------|
| [**MessageReminders**](./plugins/messageReminders) | Set local reminders for messages. Persistent, click-to-jump notifications. | Utility / Notifications |
| [**MutualServers+**](./plugins/mutualServersPlus) | View mutual servers with any user in their profile. Native API, no scraping. | Profile / Servers |

## 🚀 Quick Start

### Prerequisites

- **Node.js ≥ 22** and **pnpm ≥ 8**
- Vencord checkout at `~/dev/vencord` (or set `VENCORD_DIR`)

```bash
# Clone Vencord (if not already)
git clone https://github.com/Vendicated/Vencord.git ~/dev/vencord
cd ~/dev/vencord && pnpm install

# Clone this repo
git clone https://github.com/VoidIndustries/vencord-plugins.git ~/dev/vencord-plugins
cd ~/dev/vencord-plugins

# Install workspace deps (if any)
pnpm install

# Link plugins into Vencord and build
pnpm build
```

### In Vesktop

1. Open **Settings → Vesktop → Developer → Open Developer Settings → Vencord Location → Change**
2. Select `~/dev/vencord/dist`
3. Restart Vesktop
4. Enable plugins in **Vencord Settings → Plugins**

### Revert to Built-in Vencord

Settings → Vesktop → Developer → Vencord Location → **Reset** → Restart Vesktop.

## 🛠 Development

```bash
cd ~/dev/vencord-plugins

# Create a new plugin from template
pnpm new my-awesome-plugin

# Edit plugins/myAwesomePlugin/index.ts

# Sync symlinks only
pnpm sync

# Build once (sync + Vencord build)
pnpm build

# Watch mode (auto-rebuild on changes)
pnpm dev

# Type-check entire Vencord + plugins
pnpm typecheck
```

### Workspace Structure

```
vencord-plugins/
├── plugins/                 # Your plugins (one folder each)
│   ├── messageReminders/
│   └── mutualServersPlus/
├── templates/
│   └── devTemplate/         # Plugin scaffold
├── scripts/
│   ├── new-plugin.mjs       # Create new plugin
│   ├── sync.mjs             # Symlink plugins → Vencord userplugins
│   ├── build.mjs            # Sync + Vencord build
│   ├── dev.mjs              # Sync + Vencord watch
│   └── run-vencord.mjs      # Run pnpm in Vencord dir
├── LICENSE                  # GPL-3.0-or-later
├── package.json             # Workspace config
├── tsconfig.json            # Extends Vencord's tsconfig
└── README.md                # This file
```

## 🔐 Privacy & Security

- **No telemetry** — No analytics, no tracking
- **No external requests** — Plugins use only Vencord/Discord APIs
- **Local-only storage** — Vencord DataStore (encrypted SQLite)
- **No Discord ToS violations** — No self-bot behavior, no hidden API abuse
- **Respects user privacy** — Cannot access hidden servers, DMs, or private data

## 📜 License

All plugins licensed under **GPL-3.0-or-later** — see [LICENSE](LICENSE).

This repository contains no proprietary code. Vencord itself is GPL-3.0-or-later.

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### Quick Checklist

- [ ] Read Vencord's [authoring guide](https://github.com/Vendicated/Vencord/blob/main/.skills/authoring-plugins.md)
- [ ] Follow existing code style (run `pnpm lint` / `pnpm fmt`)
- [ ] Wrap risky code in `try/catch` and `ErrorBoundary`
- [ ] Test in Vesktop before submitting
- [ ] Update plugin's `README.md` with changes

## 🔗 Links

- [Vencord Repository](https://github.com/Vendicated/Vencord)
- [Vencord Documentation](https://docs.vencord.dev/)
- [Discord Support Server](https://discord.gg/vencord)
- [VoidIndustries](https://github.com/VoidIndustries)
- [Author: UTCANOSIk](https://github.com/UTCANOSIk)

---

**VoidIndustries** — Open-source Discord enhancements by **UTCANOSIk**, built with privacy in mind.