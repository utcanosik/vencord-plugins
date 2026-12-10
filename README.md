# vencord-plugins

Локальные пользовательские плагины для [Vencord](https://github.com/Vendicated/Vencord) (Vesktop).
Исходники живут в этом репозитории, а в upstream-клон Vencord попадают через симлинки в `src/userplugins`.

## Структура

```
~/dev/vencord            # upstream-клон Vencord (не коммитим свои плагины сюда)
~/dev/vencord-plugins    # этот репозиторий
├── plugins/             # ваши плагины, по папке на плагин
│   └── <name>/index.ts
├── templates/devTemplate # шаблон нового плагина
└── scripts/             # new / sync / build / dev
```

## Требования

- Node.js >= 22 и pnpm (уже установлены: `nodejs-lts-krypton`, `pnpm`).
- Клон Vencord в `~/dev/vencord` с установленными зависимостями (`pnpm install`).
- Если Vencord лежит в другом месте, задайте `VENCORD_DIR=/путь/к/vencord`.

## Быстрый старт

```bash
cd ~/dev/vencord-plugins

# создать плагин из шаблона (kebab-case)
pnpm new my-cool-plugin

# отредактировать plugins/myCoolPlugin/index.ts
# ...

# слинковать плагины в Vencord и собрать dist
pnpm build

# или режим наблюдения (пересборка при изменениях)
pnpm dev
```

`pnpm build` делает:

1. `scripts/sync.mjs` — создаёт/обновляет симлинки `~/dev/vencord/src/userplugins/<plugin>` → `plugins/<plugin>`.
2. `pnpm build` в `~/dev/vencord` — собирает `~/dev/vencord/dist`.

Затем в Vesktop: **Настройки → Vesktop → Developer → Open Developer Settings → Vencord Location → Change** и выбрать `~/dev/vencord/dist`. После перезапуска Vencord будет грузиться из вашей сборки.

Сброс на встроенный Vencord: там же кнопка **Reset**.

## Важно

- Папки плагинов в `src/userplugins` — симлинки. Не редактируйте их через Vencord, правьте файлы в `plugins/`.
- `sync.mjs` удаляет только свои устаревшие симлинки. Чужие файлы и папки в `src/userplugins` он не трогает.
- Имя плагина в `definePlugin({ name })` должно совпадать с именем папки в PascalCase-варианте? Нет — достаточно уникального `name`; папка может быть camelCase.
- Автор по умолчанию берётся из `$USER`; переопределяется через `VENCORD_AUTHOR`.
- Не добавляйте функции, которые уже есть в Vencord: сначала проверьте встроенный каталог (183 плагина).
- Плагины выполняются в renderer Discord и могут его уронить. Оборачивайте компоненты в `ErrorBoundary`, а рискованные колбэки — в `try/catch`.
- Официальный гайд: `~/dev/vencord/.skills/authoring-plugins.md`, правила: `~/dev/vencord/CONTRIBUTING.md`.

## Полезные команды

```bash
pnpm sync        # только синхронизировать симлинки
pnpm build       # sync + сборка dist
pnpm dev         # sync + watch-сборка
pnpm typecheck   # tsc --noEmit по всему Vencord
```

Обновление upstream Vencord:

```bash
cd ~/dev/vencord
git pull
pnpm install
pnpm build
```

## Откат

1. Vesktop → Developer Settings → Vencord Location → **Reset**.
2. Перезапустить Vesktop.
3. При необходимости вернуть `state.json` из бэкапа (см. путь в `/tmp/opencode/vesktop-backup-path`).
