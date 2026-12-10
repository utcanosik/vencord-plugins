# Security Policy

## Supported Versions

This repository tracks Vencord's main branch. Security updates are delivered via Vencord updates.

| Vencord Version | Supported |
|-----------------|-----------|
| Latest stable   | ✅        |
| Previous stable | ⚠️ Best effort |
| Older           | ❌        |

## Reporting a Vulnerability

**Do not open public issues for security vulnerabilities.**

Email: **security@voidindustries.dev** (or use GitHub Security Advisories)

Include:
- Affected plugin(s)
- Vencord version
- Steps to reproduce
- Impact assessment
- Suggested fix (if any)

We aim to respond within 72 hours.

## Security Principles

### Plugin Sandbox

- Plugins run in Discord's **renderer process** (same as web)
- No Node.js APIs — only Vencord-provided APIs
- No `require`, `fs`, `net`, `child_process`, etc.

### Data Handling

| Data Type | Storage | Encryption |
|-----------|---------|------------|
| Plugin settings | Vencord DataStore | ✅ SQLite + SQLCipher |
| User-generated data | Vencord DataStore | ✅ |
| Cache/temp | Memory only | N/A |

### Network

- **Zero external requests** by default
- Plugins may only use Vencord's `RestAPI` (proxied through Discord)
- No analytics, telemetry, or tracking endpoints

### Permissions Model

| Capability | Required API | Review |
|------------|--------------|--------|
| Read messages | `MessageEventsAPI` | ⚠️ High |
| Modify messages | `MessageUpdaterAPI` | ⚠️ High |
| User profiles | `UserProfileStore` | ✅ Standard |
| Guild info | `GuildStore` | ✅ Standard |
| Notifications | `NotificationsAPI` | ✅ Standard |
| Settings UI | `SettingsAPI` | ✅ Standard |

## Known Risk Areas

1. **Message content access** — Plugins reading messages see all content in viewed channels
2. **Profile data** — Mutual servers/nicknames exposed via official Discord API
3. **Persistence** — DataStore survives reinstalls; clear on plugin disable

## Audit Checklist for Contributors

- [ ] No `fetch`/`XMLHttpRequest`/WebSocket to external domains
- [ ] No `eval`/`Function`/`new Function` on user input
- [ ] No `localStorage`/`sessionStorage`/`indexedDB` direct access
- [ ] No `navigator.sendBeacon`/tracking pixels
- [ ] All user input sanitized before DOM insertion
- [ ] `try/catch` on all async operations
- [ ] `ErrorBoundary` on all React components
- [ ] Cleanup in `stop()` (timers, listeners, intervals)

## Disclosure Timeline

| Phase | Timeline |
|-------|----------|
| Report received | 0h |
| Acknowledgement | ≤ 72h |
| Triage | ≤ 7d |
| Fix development | ≤ 30d (critical: ≤ 7d) |
| Coordinated disclosure | After fix released |

## Contact

- **Security email**: security@voidindustries.dev
- **GPG key**: Available on GitHub profile

---

*This policy follows [GitHub's security advisories](https://docs.github.com/en/code-security/security-advisories) and [CERT/CC guidelines](https://www.cert.org/vulnerability-analysis/).*