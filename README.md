# Predella (beta)

*A predella is the row of small paintings beneath the main panel of an altarpiece: the gallery under
the big picture.*

**A gallery, viewer and note editor for your folders.** See your newest files as big pictures, open
anything without leaving the app, and write and link your notes, all in one window.

Free to use, on Windows, the Mac and Linux (Ubuntu, Debian, Linux Mint, Pop!_OS, Fedora). This is a **beta**: expect rough
edges, and tell us about them.

## What it does

- **A gallery of your newest files**, with real previews: pictures (iPhone HEIC too), PDFs, web pages,
  spreadsheets, Word and PowerPoint files, text.
- **A viewer** for all of them, with zoom, full screen and stepping through a folder.
- **A Markdown note editor** with live formatting, autosave, `[[links]]`, "Linked from" and a graph of
  how your notes connect.
- **Search inside your files**, a folder view with sorting, and a split view for two files side by side.
- **Home**: one picture tile per project folder.

## Install

### Windows

Windows 10 or 11, 64-bit.

1. Download **[Predella-Setup-0.4.16.exe](https://github.com/predella-app/predella/releases/download/v0.4.16/Predella-Setup-0.4.16.exe)** and open it.
   If Edge says it isn't commonly downloaded: click **…** beside it, **Keep**, the arrow on **Delete**, then **Keep anyway**.
2. If Windows says it protected your PC, click **More info**, then **Run anyway**. The installer can take a few seconds to show.
3. Predella installs for your account and opens. The first time, it asks which folders to show. Change them later in
   **Settings** (Ctrl+,).

### Mac

macOS 13 or later.

1. Download it for [Apple silicon](https://github.com/predella-app/predella/releases/download/v0.4.16/Predella-0.4.16-mac-arm64.zip)
   (M1 and later) or for [Intel](https://github.com/predella-app/predella/releases/download/v0.4.16/Predella-0.4.16-mac-x64.zip).
   (**Apple menu → About This Mac** says which chip yours has.)
2. Open the download, then open **Predella**. macOS says “Predella” Not Opened: click **Done** (not the
   blue button, which would throw it away).
   On macOS 13 and 14 the message has other words: close it with **OK** or **Cancel**.
3. Open **System Settings → Privacy & Security**, scroll down, click **Open Anyway**, then **Open Anyway** once more, and
   give your Mac's password.
4. Predella offers to move to your Applications folder, where it can keep itself up to date, and asks which folders to show.
   Change them later with **File → Choose Folders**.

Windows and macOS ask because Predella is not registered with Microsoft or Apple yet. They ask once. A PC with Windows'
**Smart App Control** switched on refuses every app that isn't registered, so Predella can't be installed there yet. To check
the download yourself, see [Check the download](#check-the-download).

### Ubuntu, Debian, Mint, Pop!_OS

1. Download **`predella_0.4.16_amd64.deb`** from the [latest release](../../releases).
2. Double-click it. App Center opens: click **Install**.
3. Open **Predella** from your apps. The first time, it asks which folders to show. Change them
   later: press **Alt**, then **File → Choose Folders**.

Or download and install it in one go: paste this into a terminal (it asks for your password).

```
cd ~/Downloads && wget -O predella_0.4.16_amd64.deb https://github.com/predella-app/predella/releases/download/v0.4.16/predella_0.4.16_amd64.deb && sudo apt install ./predella_0.4.16_amd64.deb
```

### Fedora

Download **`predella-0.4.16.x86_64.rpm`** from the [latest release](../../releases) and double-click it
(Software opens: click **Install**), or paste this into a terminal:

```
cd ~/Downloads && curl -fLo predella-0.4.16.x86_64.rpm https://github.com/predella-app/predella/releases/download/v0.4.16/predella-0.4.16.x86_64.rpm && sudo dnf install ./predella-0.4.16.x86_64.rpm
```

### Check the download

Each release lists the checksum of every file in `SHA256SUMS`, signed with Predella's key (`SHA256SUMS.sig`). In Windows'
PowerShell, `Get-FileHash Predella-Setup-0.4.16.exe` prints the file's checksum; in a Mac's Terminal,
`shasum -a 256 Predella-0.4.16-mac-*.zip` does; on Linux, `sha256sum` and the file's name. It should be the one in the
list (capital letters or small ones are the same).

## Updates

Predella updates itself. A new version downloads while you work, is checked, and installs when you close Predella; no
password needed. (On a Mac, from the Applications folder.) The symbol beside the logo (bottom left) shows when it is ready: click it to restart right away. Your
folders and settings stay. Turn it off in **Settings**. (Versions before 0.4.4 ask first, and for your password. On Fedora,
versions before 0.4.3 can't install updates themselves: install the new `.rpm` the same way as the first one.)

## Remove Predella

- **Windows:** Settings → Apps → Installed apps → Predella → Uninstall.
- **Mac:** quit it, then drag it from Applications to the Trash.
- **Ubuntu, Debian, Mint, Pop!_OS:** `sudo apt remove predella`. **Fedora:** `sudo dnf remove predella`.

Your files stay as they are, and so do Predella's settings, for the next time.

## With an AI assistant

If an AI assistant keeps notes on your projects, Predella can show where each one stands on its Home
tile: what's happening now, countdowns to dates, and how many things are waiting on you. It reads a
file named `CurrentState.md` in each project folder. Paste this into your assistant's instructions
(`AGENTS.md` for most coding assistants, `CLAUDE.md` for Claude Code, or a chat assistant's custom
instructions):

```
Keep a file named CurrentState.md in each project folder:
- "## Now": one or two bullets on what is happening right now.
- "## Open items": one bullet per open task. Put its date in it when it has one (2026-12-04).
- When a task needs me, write "waiting on me" in that bullet.
- Only what is true now. Move finished items to Completed.md in the same folder.
```

Without these files, Predella works the same, just without the status on Home.

## Privacy

Everything stays on your computer. No account, no tracking, no data collection. Predella reads the
folders you pick and changes nothing in them, except a note's text when you edit it. Predella itself
contacts only GitHub, to find and download new versions (turn that off in **Settings**). A web page you open in Predella
may load its own pictures and scripts from the internet, as it would in a browser.

## Problems and ideas

[Open an issue](../../issues), or write to hello@predella.org. Please include the version (**Help → About Predella**; on a Mac,
**Predella → About Predella**).

## License

Free to use; not open source. See [LICENSE.txt](LICENSE.txt). Predella is built with Electron,
Python and other open-source components, each under its own license: **Help → Third-Party Licenses**
in the app (on Windows, press **Alt** for the menu), or `/usr/share/doc/predella/` on Linux. Source code for the LGPL components is
attached to each release.
