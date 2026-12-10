# Contributing to VoidIndustries Vencord Plugins

Thank you for contributing! This document outlines the process and standards for this repository.

## 📋 Before You Start

1. **Check existing plugins** — Vencord has 180+ built-in plugins. Don't duplicate.
2. **Read the authoring guide** — [Vencord Plugin Authoring](https://github.com/Vendicated/Vencord/blob/main/.skills/authoring-plugins.md)
3. **Search issues** — Avoid duplicate work.

## 🛠 Development Setup

```bash
# Fork and clone
git clone https://github.com/YOUR_FORK/vencord-plugins.git
cd vencord-plugins

# Link to your Vencord checkout
export VENCORD_DIR=~/dev/vencord  # or your path
pnpm install
pnpm build
```

## 📝 Code Standards

### TypeScript

- Strict mode enabled (extends Vencord's tsconfig)
- No `any` unless absolutely necessary
- Proper types for all public APIs

### Linting & Formatting

```bash
pnpm lint      # oxlint
pnpm fmt       # oxfmt
pnpm typecheck # tsc --noEmit
```

All checks must pass before PR.

### Architecture

- **Single responsibility** — One feature per plugin
- **Error boundaries** — Wrap UI components in `ErrorBoundary`
- **Safe async** — Always `try/catch` in callbacks
- **No global pollution** — Use Vencord APIs, not `window.*`
- **Cleanup** — Implement `stop()` to remove listeners/timers

### Plugin Structure

```
plugins/MyPlugin/
├── index.ts          # Main export (definePlugin)
├── components/       # React components
├── settings.ts       # definePluginSettings (if needed)
├── styles.css        # Scoped CSS (prefix with plugin shortname)
└── README.md         # User-facing documentation
```

## 🔒 Privacy & Security Requirements

- **No network requests** outside Discord/Vencord APIs
- **No data collection** — no analytics, no tracking
- **No ToS violations** — no self-bot, no hidden API abuse
- **Respect privacy settings** — honor Discord's mutual guilds visibility
- **Local storage only** — Vencord DataStore (encrypted)
- **No hardcoded secrets** — tokens, keys, personal IDs

## 🧪 Testing

1. Build: `pnpm build`
2. Test in Vesktop with **only your plugin enabled**
3. Verify:
   - No console errors
   - Settings persist
   - UI works in Light/Dark themes
   - No memory leaks (open/close profile/modal repeatedly)
   - Works in DMs, groups, servers

## 📦 Submitting a Plugin

### New Plugin

1. `pnpm new my-plugin-name`
2. Implement in `plugins/myPluginName/`
3. Add `README.md` with features, usage, privacy notes
4. Run all checks: `pnpm lint && pnpm fmt && pnpm typecheck && pnpm build`
5. Open PR with:
   - Clear title: `feat: add MyPluginName`
   - Description of what it does
   - Screenshots/GIFs for UI changes
   - Privacy impact statement

### Bug Fix / Improvement

1. Reference issue if exists
2. Minimal, focused changes
3. Update plugin's `README.md` if behavior changes
4. All checks pass

## 📋 PR Review Checklist

| Item | Required |
|------|----------|
| `pnpm lint` passes | ✅ |
| `pnpm fmt` passes | ✅ |
| `pnpm typecheck` passes | ✅ |
| `pnpm build` succeeds | ✅ |
| Plugin has `README.md` | ✅ |
| No console.log/debugger left | ✅ |
| ErrorBoundary on UI components | ✅ |
| Proper cleanup in `stop()` | ✅ |
| GPL-3.0 header on new files | ✅ |
| Author uses `Devs.Ven` or `0n` | ✅ |

## 🏷 Versioning

Plugins don't have individual versions — they ship with Vencord. Breaking changes require Vencord version bump.

## 📄 License

By contributing, you agree your code is licensed under **GPL-3.0-or-later** (same as Vencord).

---

**Questions?** Open a discussion or check [Vencord's contributing guide](https://github.com/Vendicated/Vencord/blob/main/CONTRIBUTING.md).