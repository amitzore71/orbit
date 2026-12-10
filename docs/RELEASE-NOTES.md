# Orbit 0.5.1 — 10 December 2026

- Fixes reordering Today's task list when completed tasks are present so Move up / Move down matches the on-screen order and leaves completed items in place.
- Prevents cancelling Backup or Restore file dialogs (or the in-app Restore confirmation) from leaving a running focus timer paused.
- Fixes virtualized task list arrow-key navigation snapping the scroll position back during wheel or trackpad scrolling.
- Keeps Focus-page presets and ambient soundscapes synchronized with the Settings draft so saving other settings does not revert them.
- Uses the runtime's single "today" date across task creation, planning, reordering, and completion to avoid midnight boundary mismatches.
- Closes Focus-page popovers (task picker, presets, soundscapes) on outside click and traps Tab focus inside the Command Palette, detail sheets, and quit dialog.
- Returns an explicit runtime error if task creation receives an unexpected storage reply.

# Orbit 0.5.0 — 22 November 2026

- Adds native window Maximize / Restore (titlebar button, double-click titlebar, and tray restore preserving maximized state).
- Adds Live Session Flow Controls: `+5m` live timer extension (capped at 180 min) and quick Focus Presets (*Sprint*, *Classic*, *Deep Work*, *Ultradian*).
- Adds Daily Focus Goal, current/best streak tracking, and an interactive 12-week activity heatmap in Insights.
- Adds Zen Focus Mode (`Ctrl+Shift+F`) and a keyboard-first Command Palette (`Ctrl+K`) with quick search, view switching (`Alt+1..4`), and instant *Create & focus*.
- Adds Built-in Ambient Focus Soundscapes (*Brown noise*, *Soft rain*, *Warm cafe*, *Deep drone*) powered by an offline procedural Web Audio engine with smooth timer-synced fading.
- Adds native Windows Taskbar Progress Bar (`ITaskbarList3`) and live tray hover countdown tooltip.
- Adds Task Tags / Categories with filter pills, color-coded badges, CSV tag export, and **Peak Focus Hours (Time of day)** & **Focus by Tag** analytics in Insights.

# Orbit 0.4.0 — 21 November 2026

- Rebuilds the Obsidian and Alabaster design system with Geist Mono tabular numerals, pure-CSS UI primitives, and a bespoke inline SVG icon set.
- Redesigns the Focus workspace, chronometer dial (with an isolated static SVG bezel and GPU-friendly ticks), Tasks, Insights, and Settings views.
- Splits desktop widgets into a lightweight `WidgetApp` entry point and removes `motion` and `@phosphor-icons/react` to shrink bundle size and memory overhead.
- Adds task start and end date tracking (automatic on focus start/completion plus manual date controls in the task drawer), keeps completed tasks visible in place, and includes completed tasks and dates in UTF-8 CSV exports.
- Adds Windows 10 (64-bit) support across the installer, application manifest, and DWM backdrop fallback alongside Windows 11.
- Defers main-window WebView creation when launched with `--tray` and tunes WebView2 browser arguments for lower background memory footprint.

# Orbit 0.3.1 — 21 October 2026

- Adds four accent presets, Comfortable/Compact density, and Standard/Reduced/Off animation levels with local previews, explicit Save/Discard, and Reset appearance.
- Improves text sizes, shared controls, report labels, and compact layouts across the workspace and desktop widgets. Short windows keep Start/Pause alongside the countdown.
- Remembers task filters, search, list position, report dates, and settings categories during navigation. Adds keyboard access through virtualized rows and Escape/focus restoration for detail panels and the focus picker.
- Displays the configured Windows shortcut and distinguishes current-session work from the next selected task.
- Separates live countdown subscriptions from the workspace, coalesces revisioned snapshot refreshes, defers Insights/Settings code, and targets timer/visibility events to individual native windows.
- Keeps schema 4, existing data, backups, session attribution, and legacy reduced-motion settings. New motion preferences synchronize the legacy boolean when saved.

This release packages the experience upgrade. Prior performance measurements identify the tested upgrade candidate; the versioned release is rebuilt with 0.3.1 metadata. The main-window memory target remains missed and the ten-minute hidden CPU check remains incomplete. See the [experience upgrade report](EXPERIENCE-UPGRADE.md) for current build validation and measurements.

# Orbit 0.3.0 — 21 October 2026

- Replaces Slint with a bundled Next.js / React interface in Tauri 2. Production builds embed static assets and run without a Node server or internet connection.
- Combines the orbital timer and Today plan in one Focus workspace; redesigns Tasks, Insights, Settings, and all three desktop widgets.
- Adds shared motion primitives, spring navigation, animated session progress and reports, matching light/dark appearance, reduced motion, and high-contrast support.
- Extracts a UI-independent serialized Rust runtime. Timer truth, SQLite safety, Windows integration, schema 4, legacy/custom paths, and stable task attribution remain in Rust.
- Uses typed IPC and string IDs; separates timer events from application changes and preserves pending-vs-durable error handling.
- Retains installer/notification identity and close-to-tray behavior. Adds WebView2 prerequisite handling, local font assets/notices, whole-process-tree resource measurements, and an interactive startup probe.

Validation and measurement scope are recorded in RELEASE-VALIDATION.md and PERFORMANCE.md. Historical release records follow.

# Orbit 0.2.0 — 20 October 2026

Orbit 0.2 adds a quieter light/dark interface and a complete task-to-focus workflow while retaining the native Rust/Slint software renderer.

- Three primary destinations: Timer, Tasks, and Reports. Widgets, Data, and About live in grouped Settings.
- Today planning and ordering, Unicode task search, Carry forward, Completed, Trash, and timed deletion Undo.
- Timer task picker, quick-add, explicit Start focus / Use next behavior, current/next task context, and Resume wording.
- Coalesced one-minute running checkpoints, persistent blocked-save status, and an explicit Retry saving action.
- Preserved settings drafts, Save/Discard, shortcut recording and disable controls, Windows theme following, and reduced-motion handling.
- Native file selection, verified SQLite snapshots, pre-upgrade backups, and atomic restoration with a pre-restore recovery copy. The timer remains paused after restore; this computer's startup opt-in is retained.
- Custom report ranges, session details, and UTF-8 CSV export with formula-safe task titles. Long chart ranges are grouped for readability; CSV retains daily detail.

Existing databases migrate to schema 4 after an automatic backup. Old task IDs, estimates, completed sessions, partial time, and deleted-task history are retained. Existing tasks remain unplanned. Upgrades preserve the previous light appearance and configured shortcuts; new installations follow Windows and leave the skip shortcut disabled.

Older Orbit versions cannot open schema 4. Keep the pre-upgrade backup if a downgrade is needed. Uninstall retains data. Manual and pre-restore backups are retained; the latest three automatic upgrade backups are retained. Native restore replaces the database through SQLite's backup transaction and refreshes the application in place; a restart is unnecessary.

Performance measurements identify the binary and test scope. See PERFORMANCE.md and RELEASE-VALIDATION.md. No comparative “fastest app” claim is established by these measurements.

# Orbit 0.1.1 — 20 October 2026

Orbit 0.1.1 prioritizes fast startup, low runtime memory, and reliable persistence.

- Ship an uncompressed executable by default; ZIP and installer downloads remain compressed.
- Preserve pending task edits when completion is toggled, and coalesce task snapshots to prevent reply backlogs.
- Apply settings only after storage confirms the write.
- Save the final paused session asynchronously through reserved queue capacity before exit.
- Recover correctly after canceled Windows shutdown and sleep/resume during storage errors.
- Bound historical report reads while preserving unusually long legacy intervals.

Requires Windows 11 22H2 or newer, x64. Use the installer or extract the portable ZIP and run orbit.exe. The executable is unsigned.

Existing databases migrate to schema 3. Back up the data directory while Orbit is closed before upgrading; Orbit 0.1.0 cannot open a migrated database. Uninstall retains user data.

SHA256SUMS.txt contains hashes for the installer and portable ZIP. Validation results and measured executable identities are included in the packaged documentation.


# Orbit 0.1.0

Initial Windows 11 x64 release: three timer modes; tasks and estimates; SQLite settings and history; daily, weekly, and monthly reports; tray controls; configurable global shortcuts; soft alarms and volume; Windows notifications; opt-in autostart; three independently enabled widgets with saved placement, layering, and click-through recovery.

Software rendering is the default, with a DPI-aware Windows manifest and a statically linked CRT. Mica falls back to solid surfaces when unavailable or high contrast is active. The About page includes the standard AboutSlint attribution widget.

Task analytics show focus time, share of total focus, and completed sessions for each task in daily, weekly, and monthly reports. Partial sessions, deleted tasks, and unassigned time retain their history. Report titles are resolved once per task, the tasks widget uses a lightweight daily summary, and startup defers analytics until Reports is opened.

Window movement uses Slint's native WindowMoveArea for the main window and all widgets. This fixes controls becoming unclickable after a drag consumed the mouse-release event.

No accounts, cloud sync, ambient sounds, streaks, heatmaps, focus-lock, automatic updater, or WorkerW desktop attachment are included. Release binaries are unsigned unless a distributor signs them separately.

Memory and reliability audit: bounded storage/native queues and alarm/toast concurrency; atomic task mutation snapshots; deterministic native-thread shutdown; safe native drag dispatch; virtualized task rows; minimized display-timer suspension; coalesced reports and schema-v2 report index/join. Schema v1 databases migrate automatically. See the [historical stability audit](https://github.com/amitzore71/orbit/blob/v0.2.0/docs/STABILITY.md) for that release's stress and heap/handle results.

Existing pre-Orbit databases are reopened in place. The installer retains its upgrade identity and migrates an existing startup opt-in. Earlier performance and memory-audit records remain labelled as historical evidence.
