<p align="center">
  <img src="docs/media/banner.png" alt="RustSteam: a pixel-art Steam client written in Rust" width="100%">
</p>

<p align="center">
  <a href="#screenshots"><b>Screenshots</b></a> ·
  <a href="#download"><b>Download</b></a> ·
  <a href="#faq"><b>FAQ</b></a> ·
  <a href="#benchmarks"><b>Benchmarks</b></a> ·
  <a href="#status"><b>Status</b></a> ·
  <a href="#build-from-source"><b>Build</b></a> ·
  <a href="CHANGELOG.md"><b>Changelog</b></a>
</p>

<p align="center">
  <a href="https://github.com/SegMind25/SteamRust/actions/workflows/build.yml"><img alt="Build" src="https://img.shields.io/github/actions/workflow/status/SegMind25/SteamRust/build.yml?branch=main&style=flat-square&label=build&color=EF7D57"></a>
  <a href="https://github.com/SegMind25/SteamRust/releases/latest"><img alt="Release" src="https://img.shields.io/github/v/release/SegMind25/SteamRust?include_prereleases&style=flat-square&color=EF7D57"></a>
  <img alt="Linux and Windows" src="https://img.shields.io/badge/Linux%20%C2%B7%20Windows-41A6F6?style=flat-square">
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-38B764?style=flat-square">
</p>

# RustSteam

**A fast, lightweight, pixel-art Steam client for Linux and Windows, written in Rust.**

RustSteam draws your Store, Library, Downloads, Friends & Chat, Workshop,
Steam Families, Inventory, Steam Cloud, Shift+Tab overlay, and Big Picture /
Steam Deck UI natively on the GPU with [egui](https://github.com/emilk/egui) in
**one process**: no embedded Chromium and no fleet of `steamwebhelper`
processes.

- **Pixel art all the way down:** square corners, chunky 2 px outlines, hard
  drop shadows, square status dots and avatars, the
  [Pixelify Sans](https://github.com/eifetx/Pixelify-Sans) pixel font, and a
  night-sky palette with a rust-orange accent. The classic smooth palettes
  (NEVKO, Midnight, Classic, OLED, Daylight) are still in
  **Settings → Appearance**.
- **Built for Linux & Windows:** native Wayland and X11 on Linux, per-game
  Proton selection, Vulkan Shift+Tab overlay, windowless Steam host, system tray
  and desktop notifications, plus packages for Arch, Debian/Ubuntu, Fedora,
  AppImage (SteamOS/Bazzite), Flatpak, and Windows.
- **Big Picture & Steam Deck UI:** controller-first fullscreen interface with
  Quick Access menu (`ruststeam --bigpicture` or `ruststeam --steam-deck`).
- **Custom themes & Rhai plugins:** declarative theme support and sandboxed
  Rhai plugins.
- **Try without signing in:** run `ruststeam --demo` to explore the interface
  with sample data before ever entering your Steam account.

RustSteam is a fork of [Aurora](https://github.com/mollie2999/Aurora), which
was built on [SteamInRust](https://github.com/madonchik123/SteamInRust) by
madonchik123. Free, open source (MIT), and unofficial.

## Screenshots

<table>
  <tr>
    <td width="50%">
      <img src="docs/media/screenshots/library.png" alt="RustSteam's pixel-art library">
      <p align="center"><sub><b>Library</b>: collections, filters and What's new</sub></p>
    </td>
    <td width="50%">
      <img src="docs/media/screenshots/store.png" alt="RustSteam's pixel-art store">
      <p align="center"><sub><b>Store</b>: trailers, Discovery Queue, Points Shop and reviews</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/media/screenshots/profile.png" alt="A profile in RustSteam">
      <p align="center"><sub><b>Profile</b>: activity, showcases and comments</sub></p>
    </td>
    <td width="50%">
      <img src="docs/media/screenshots/bigpicture.png" alt="RustSteam's Big Picture mode">
      <p align="center"><sub><b>Big Picture</b>: fullscreen controller &amp; keyboard navigation</sub></p>
    </td>
  </tr>
</table>

<p align="center">
  <img src="docs/media/screenshots/inventory.png" alt="RustSteam's inventory" width="100%">
</p>

<sub>Captured with <code>ruststeam --demo</code> (sample account data, no sign-in).</sub>

## FAQ

### Is RustSteam safe to use with my Steam account?
Yes. RustSteam signs in directly to Valve using the same Steam authentication
protocol as the official desktop client and the Steam Mobile app (password,
Steam Guard, or QR code). Your credentials stay on your own PC in private
user storage and are never sent anywhere except Steam. The entire codebase is
MIT-licensed with **zero telemetry**—outside of Steam, RustSteam only contacts
GitHub for updates, an exchange-rate service when checking gift regions, and
optionally IsThereAnyDeal if you supply your own API key. You can also test
everything safely first with `ruststeam --demo` without signing in.

### Will RustSteam get me banned in VAC, Easy Anti-Cheat, or BattlEye games?
RustSteam does not modify games or inject into anti-cheat. By default on Linux,
RustSteam launches games through the windowless Steam host using Valve's own
installed Steam engine; the first time you try an anti-cheat title on the
headless host, RustSteam shows an explicit warning about potential launch
failures, kicks, or bans. Valve's official Steam client remains available
whenever you prefer to run anti-cheat titles through the standard Steam UI.

### Why do I still need Steam installed on Linux?
RustSteam reuses your existing Steam installation on disk for **Proton**, shader
caches, and Valve's Steamworks/DRM engine via the windowless Steam host. You do
not need to launch or leave Valve's Chromium desktop interface running in the
background (which saves ~1.5 GB of RAM and ~27 processes).

### How is RustSteam different from SteamInRust?
RustSteam started from [SteamInRust](https://github.com/madonchik123/SteamInRust)
by madonchik123 and grew into a Linux-and-Windows Steam client. On top of the
Rust/egui foundation, RustSteam adds full Linux support (Wayland and X11),
per-game Proton launching, the windowless Steam host for native and SteamStub
DRM games, a Linux Vulkan Shift+Tab overlay, Big Picture & Steam Deck Game Mode,
Steam Families, Steam Input controller settings, live Steam Broadcast viewing,
a declarative theme engine, 4 UI languages, security hardening, and native
Linux/Windows packaging.

### Does RustSteam bypass Steam DRM or let you play unowned games?
No. Ownership and DRM handling are strictly fail-closed: SteamStub DRM and
native games authenticate through Valve's own engine on your signed-in Steam
account.

## Every game launches

RustSteam starts installed Steam games through the windowless Steam host by
default when RustSteam is online and the host is available. The host uses your
installed Steam engine for Steamworks and ownership checks.

On Linux, games with both builds installed use the native build by default.
**Manage › Compatibility** switches a game to Proton or to a specific Proton
version. On Windows, games run natively.

The first time you try an anti-cheat game on the headless host, RustSteam asks
you to acknowledge the risk of launch failures, kicks or bans. The official
Steam client is still available for games that need it. Compatible games can
also start when the host is unavailable.

## Benchmarks

**Aurora 1.0.0-rc4** (the engine RustSteam is built on) against the official Steam client (build `1792618285`,
vanilla with mods unhooked), on the same PC and Steam account: AMD Ryzen 7
5700X, 16 GB RAM, NVIDIA GeForce RTX 5070, CachyOS with GNOME on Wayland.
Measured on **25 November 2026**. Every figure is the median of 3 runs after a
warm-up run:

| Metric | Steam | Aurora 1.0.0-rc4 | Difference |
| --- | ---: | ---: | ---: |
| Start → first window | 3.41 s | **0.18 s** | **19× faster** |
| Start → main window, signed in | 5.55 s | **2.18 s** | **2.5× faster** |
| Memory when idle (PSS, all processes) | 1,637 MB | **150 MB** | **10.9× less RAM** |
| CPU when idle | 14.1 % of a core (12.2–16.9 %) | **0.3 %** | **43× less CPU** |
| Running processes | 28 | **1** | **Single process** |
| Program size (excluding games/caches) | 2,217 MB | **63 MB** | **35× smaller** |

Both clients signed in automatically on launch. Idle memory is measured 45 s
after the main window opens; idle CPU is measured over the following 30 s.
Steam's program size excludes games, user data, caches, compatibility tools,
and mods. RustSteam's size includes `ruststeam`, `steamhost`, the Linux Vulkan
overlay layer, and both Windows `steamclient` DLLs. RustSteam still needs Steam
installed on disk on Linux for Proton and the Steam host.

Full methodology, script, and every individual run:
[docs/benchmarks-linux.md](docs/benchmarks-linux.md).

## Download

Get the latest build from
[GitHub Releases](https://github.com/SegMind25/SteamRust/releases/latest):

| File | Platform & install |
| --- | --- |
| `RustSteam-<version>-x86_64.AppImage` | **Linux x86_64 (AppImage)** — portable for SteamOS, Bazzite, and immutable distros; supports [Gear Lever](https://mijorus.it/projects/gearlever/) & `.zsync` updates |
| `ruststeam-bin-<version>-1-x86_64.pkg.tar.zst` | **Arch Linux / CachyOS / EndeavourOS** — `sudo pacman -U ./ruststeam-bin-….pkg.tar.zst` (`PKGBUILD` also attached) |
| `ruststeam_<version>_amd64.deb` | **Debian, Ubuntu 22.04+, Linux Mint, Pop!_OS** — `sudo apt install ./ruststeam_…_amd64.deb` |
| `ruststeam-<version>-1.x86_64.rpm` | **Fedora, openSUSE, RHEL-based** — `sudo dnf install ./ruststeam-….rpm` |
| `RustSteam-Linux-x86_64.tar.gz` | **Generic Linux x86_64** — unpack and run `./ruststeam` |
| `RustSteam-<version>-x86_64.flatpak` | **Experimental Flatpak** — `flatpak install --user ./RustSteam-….flatpak` (Flathub submission planned once ready) |
| `RustSteam-Setup-<version>.exe` | **Windows 10 / 11 (64-bit)** — user-level installer with automatic updates |
| `RustSteam-<version>-portable.zip` | **Windows 10 / 11 (64-bit)** — portable archive, no installer |

> **Note on Flatpak:** The experimental Flatpak keeps its own settings and
> library data. It bundles the `steamhost` helper, which needs access to Valve's
> Steam engine for the headless launch path. Use a native package or AppImage
> for the smoothest host Steam, Proton, and in-game overlay integration.

Store trailers on Linux need `ffmpeg`, and `libpulse` for sound.

## Status

RustSteam's feature coverage compared with Valve's Steam desktop client on
Windows and Linux.

**0** unavailable · **0.25** limited support · **0.5** usable with major gaps ·
**0.75** most common workflows covered · **1** covers the workflows RustSteam
targets for that feature. The table notes intentional exclusions, browser
handoffs, and Steam dependencies. Compatibility can vary by game, platform,
and package.

| Steam desktop feature | RustSteam / 1 | Coverage and limits |
| --- | ---: | --- |
| Sign-in and accounts | 1 | Password, Steam Guard, QR sign-in, and saved accounts. Sensitive account changes open Steam's website. |
| Steam Families | 0.75 | Shared library, family creation, invites, and member management. Parental controls and purchase requests open Steam's website. |
| Offline mode and reconnecting | 0.75 | Cached library, offline launches for supported games, and automatic reconnect. Steam's handling of reported offline playtime is unconfirmed. |
| Library and collections | 0.75 | Search, filters, non-Steam shortcuts, synced static collections, and optional hiding of the What's new shelf. Steam's dynamic collections are read-only. |
| Downloads, installs, and storage | 1 | Queued and resumable downloads, drag reordering, scheduled updates, file verification, library moves, and backup and restore. Local network game transfers are outside RustSteam's scope. |
| Store and purchases | 1 | Search, trailers, wishlist, Discovery Queue, Points Shop, and review writing. Payment is handled on Steam's website. |
| Friends and chat | 0.75 | Friends list, presence, invites, direct messages, and group text chats. Voice channels are visible in group chat, with no support for voice calls. |
| Community | 0.75 | Activity feed, profile editing, game hubs, guides, and discussion browsing. Some community actions still open Steam's website. |
| Workshop | 0.75 | Browse, subscribe, and download mods. Publishing support covers single-file uploads through the in-game API. |
| Inventory, trading, and Market | 0.5 | View inventory, check prices, list items, and send basic trade offers. The trade inbox and Market browsing open Steam's website. |
| Steam Cloud | 1 | Per-game sync, conflict resolution with local backups, and viewing and deleting remote saves. |
| Game launch and Proton | 1 | Native Linux launches and per-game Proton selection. The windowless Steam host is the default when available. Anti-cheat games show a first-launch warning. |
| In-game Steam features | 0.75 | Achievements, stats, lobbies, and other Steamworks features on supported routes. RustSteam's own implementation lacks Steam Datagram Relay for modern multiplayer. |
| Steam Input | 0.5 | Controller testing, calibration, per-game overrides, community layouts, and binding editing. In-game support depends on the game and launch route. |
| Shift+Tab overlay | 1 | In-game rendering on supported Windows games and via a Vulkan layer on Linux, with a window fallback on some launch paths. Includes notes, screenshots, and an FPS counter. An in-game browser is outside RustSteam's scope. |
| Desktop integration | 0.75 | Desktop notifications and tray menus on Windows and supported Linux desktops. Registering RustSteam as the `steam://` link handler is Windows-only. |
| Settings, languages, and updates | 0.75 | English, French, Spanish, and Russian UI. Windows installer updates automatically; Linux AppImage supports Gear Lever / `.zsync` updates. |
| Steam Broadcast | 0.25 | RustSteam can watch live broadcasts on Linux. Hosting broadcasts is unavailable. |
| Big Picture | 0.75 | Fullscreen Library, Store, Downloads, Friends, text chat, and settings with controller and keyboard navigation. |
| Remote Play | 0 | No game streaming or Remote Play Together. |
| Game Recording | 0 | No gameplay clip recording. |

Open Big Picture with the monitor button, the app menu, the controller's
Guide button while RustSteam is focused, or `ruststeam --bigpicture`. Use
`--bigpicture=window` to open it in a window.

To try RustSteam's Deck interface on a desktop, use `ruststeam --steam-deck`
(full screen) or `ruststeam --steam-deck=window`. Press `F2` or click
**Quick Access** while Big Picture has focus. Press `Esc` to go back, `F1` for
the main menu, and `F11` to toggle fullscreen. The preview uses your normal
RustSteam library and settings; it does not emulate Deck hardware, claim a SteamOS
session, or activate system-level controls.

See [Steamworks compatibility](docs/steam-compatibility.md) for in-game API
details and the [changelog](CHANGELOG.md) for release history.

## Build from source

Every push to `main` is built for Linux and Windows by
[GitHub Actions](.github/workflows/build.yml); download the results from the
run's **Artifacts**, or from [Releases](https://github.com/SegMind25/SteamRust/releases)
for tagged versions (`git tag v1.0.0 && git push --tags`).

To build locally you need [Rust](https://rustup.rs). On Linux, install the
libudev, D-Bus, OpenSSL and xkbcommon development packages (`libudev-dev
libdbus-1-dev libssl-dev libxkbcommon-dev` on Debian and Ubuntu).

```sh
git clone https://github.com/SegMind25/SteamRust.git
cd SteamRust
cargo build --release -p ruststeam -p steamhost
target/release/ruststeam            # sign in with your account
target/release/ruststeam --demo     # sample data, no sign-in
```

On Windows, `cargo xtask package` builds the installer and the portable zip.

## Credits

A fork of [Aurora](https://github.com/mollie2999/Aurora) by mollie2999, built
on [SteamInRust](https://github.com/madonchik123/SteamInRust) by madonchik123.
Fonts: [Pixelify Sans](https://github.com/eifetx/Pixelify-Sans),
[Geist](https://github.com/vercel/geist-font) and [Inter](https://rsms.me/inter/)
(OFL). Palette after [Sweetie 16](https://lospec.com/palette-list/sweetie-16) by
GrafxKid. Icons: [Phosphor](https://phosphoricons.com) (MIT). Protocol
definitions: [SteamDatabase/Protobufs](https://github.com/SteamDatabase/Protobufs).
Price history: [IsThereAnyDeal](https://isthereanydeal.com).

## License

[MIT](LICENSE). Unofficial. Not affiliated with Valve. Steam is a trademark of
Valve Corporation.
