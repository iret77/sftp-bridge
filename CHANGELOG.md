# Changelog

## 0.4.0

Fork release combining the changes offered upstream in hygorfragas/sftp-bridge#1 to #11.

### Added
- Localization: English, Português (Brasil), Español and Deutsch, following Orca's UI language (#1).
- Archive operations run as cancellable jobs without fixed time limits, with a progress bar and a Cancel action (#10).
- Extracting and compressing ask before overwriting existing files: extract into a new subfolder, keep existing, overwrite or cancel; use another archive name, replace or cancel (#8).

### Fixed
- Security: file names sent by the server can no longer write outside the download target (#2).
- Security: SSH host keys are verified on the ssh2 path. There is no silent fallback after a host-key failure, and the password goes only to real password prompts (#3).
- Your `StrictHostKeyChecking`, `HashKnownHosts` and known_hosts files from `~/.ssh/config` are respected, and usernames are never guessed (no more `root@host` attempts) (#9).
- Rename, new file and backups never overwrite existing files without confirmation (#4).
- Transfer queue:
  - no zero-filled files after cancel and restart, and no double runs after pause and resume;
  - files that grew since the listing are no longer cut off;
  - no endless hang after a disconnect;
  - no worker crash on EPIPE (#7).
- Quick editor:
  - no lost typing during a save, CRLF is kept, and non-UTF-8 files open read-only;
  - saves are atomic and keep permissions (#5).
- Actions after switching a pane's host can no longer hit the wrong server. Finder drops go through the conflict check, and the live tail stops with the panel (#6).
- Stopping the live log viewer also ends `tail -F` on the remote host (#11).
- Integration of the above:
  - the SFTP request guard covers `setstat` and the OpenSSH rename/fsync extensions, and passes their "not supported" errors through;
  - a host-key rejection can no longer race into the ssh2 fallback;
  - tests never touch the real `~/.ssh`.
