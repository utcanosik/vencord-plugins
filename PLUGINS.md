# VoidIndustries Plugin Catalog

Official plugins maintained in this repository. All plugins are GPL-3.0-or-later.

## Released Plugins

| Plugin | Version | Category | Status | Description |
|--------|---------|----------|--------|-------------|
| [MessageReminders](./plugins/messageReminders) | 1.0.0 | Utility / Notifications | ✅ Stable | Local message reminders with persistence and click-to-jump |
| [MutualServers+](./plugins/mutualServersPlus) | 1.0.0 | Profile / Servers | ✅ Stable | View mutual servers in user profiles via official API |

## Plugin Status Definitions

- **Stable** — Tested, documented, ready for daily use
- **Beta** — Functional, may have minor issues, needs testing
- **Alpha** — Early development, breaking changes likely
- **Deprecated** — No longer maintained, use alternative

## Compatibility Matrix

| Plugin | Vencord Desktop | Vencord Browser | Vesktop | Requires API |
|--------|-----------------|-----------------|---------|--------------|
| MessageReminders | ✅ | ✅ | ✅ | DataStore, Notifications, ContextMenu |
| MutualServers+ | ✅ | ✅ | ✅ | UserProfileStore, NavigationRouter, IconUtils |

## Installing Individual Plugins

Each plugin is a self-contained folder in `plugins/`. To use only specific plugins:

```bash
# Clone repo
git clone https://github.com/VoidIndustries/vencord-plugins.git

# Build (links all plugins)
pnpm build

# In Vencord Settings → Plugins, disable unwanted ones
```

## Submitting New Plugins

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

### Requirements

1. **Unique functionality** — Not already in Vencord core (180+ plugins)
2. **Privacy-first** — No tracking, no external requests, local-only
3. **GPL-3.0 compatible** — Code must be GPL-3.0-or-later
4. **Documented** — README.md with features, usage, privacy notes
5. **Tested** — Works in Vesktop, no console errors

---

*Last updated: 2025-12-10*