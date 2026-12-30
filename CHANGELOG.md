# Change Log

<!-- Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file. -->

## Table of Contents

- [1.0](#100---unreleased) - Initial Release

## [1.0.0] - UNRELEASED

### Added

- cli tui for git client
- more custom git workflow commands
- glossary command with advanced git terms
- completions

## [0.14.1] - 2026-12-30

### Fixed

- bisgit conflict detects rename conflicts (thanks [@ZCravenQ](https://github.com/ZCravenQ))

## [0.14.0] - 2026-12-26

### Changed

- bisgit coauthor supports a -m --message flag
- bisgit coauthor command improved ux

## [0.13.0] - 2026-09-04

### Added

- bisgit worktree subcommands
  - `gi wt add` replaces `gi wt`
  - `gi wt rm` to remove a worktree and branch
  - `gi wt ls` shorthand for git worktree list

### Fixed

- gi wt doesn't unnecessarily require a remote

### Removed

- gi wt `--sync` flag

## [0.12.1] - 2026-07-16

### Added

- Added worktree sync command

## [0.12.0] - 2026-05-12

### Added

- Migrated to ink v7
- Added worktree helper command

## [0.11.0] - 2026-03-27

### Added

- gi syncfork command

### Fixed

- Commit message of gi savepoint

## [0.10.0] - 2026-03-05

### Added

- Add status lists to main TUI
- Add add/commit keybindings

### Fixed

- Main TUI header/footer are more responsive on smaller terminals

## [0.9.1] - 2026-03-04

### Fixed

- Pruned remote branches and tags won't break autoprune cli spinner
- Fixed issue causing background color detection to interfere with ink's input detection

## [0.9.0] - 2026-02-02

### Added

- Added git switch command overload
- Added git config command overload

## [0.8.1] - 2026-01-30

### Fixed

- Fixed formatting and reset behavior of wipe command

## [0.8.0] - 2026-01-27

### Added

- stashes pages with various stash commands
- gi coauthor with no args provides a list of names to choose from based on history

## [0.7.0] - 2026-01-25

### Added

- gi lines command to show change counts of files, stashes, or commits

### Fixed

- gi files command no longer omits untracked files of stash refs
- improve navigation of reflog and blame

## [0.6.0] - 2026-01-24

### Added

- Add files page
- Add more log modes
- Add panning ability for some views
- Add error modals and better error handling

## [0.5.0] - 2026-01-21

### Added

- Reflog and tags mode for log page
- Improved modal design

### Fixed

- Stop amend if no staged changes
- Autoprune works better with squash merged branches

## [0.4.0] - 2026-01-17

### Added

- Branch page with branches, worktrees, and remotes
- Create, delete, and switch branches

### Fixed

- Removed section top line breaks

## [0.3.0] - 2026-01-16

### Added

- Navigation for pages
- Checkout commits on log page
- Application design to make it feasible to add more TUI sections

## [0.2.0] - 2026-01-08

### Added

- Log and Status Page for main TUI
- Starter Interactivity

## [0.1.0] - 2026-01-02

### Added

- More commands use TUI for better UX
- Much more commmands

## [0.0.0] - 2025-12-31

### Added

- git and gh wrappers
- several custom git workflow commands
