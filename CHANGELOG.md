# Changelog

## RustSteam 1.0.0-rc7 (unreleased)

### Look and feel

* **Pixel art everywhere:** the default **RustSteam** theme has a night-sky
  palette with a rust-orange accent, square corners, 2 px outlines, hard drop
  shadows, square status dots and avatars, and the Pixelify Sans pixel font.
* **New icon:** a pixel-art rusty gear letting off steam.

### Performance

* **Lower ping while downloading in a game:** when downloads are allowed while
  playing, they now slow down to 2.5 MB/s during a game. Change or turn this
  off with **Limit bandwidth while playing** in the download settings.
* **Smoother bandwidth limit:** downloads are spaced out evenly instead of
  arriving in bursts, a changed limit applies right away, and setting a limit
  in the middle of a big download no longer stalls it.
* Store trailers pause when a game starts, leaving the CPU and GPU to the game.
* Downloads that are still preparing also pause when a game starts.
* More than 32 parallel connections no longer reconnect all the time.

### Fixes

* **Windows:** no more "gldriverquery.exe - System Error" window when a game
  starts through the Steam host and Steam's own driver check can't run.
* **Windows:** the web sign-in window some games open can start: the package
  was missing `WebView2Loader.dll`.
* RustSteam no longer crashes at startup in Spanish, French or Russian (the
  translation files listed some texts twice).

### Maintenance

* GitHub Actions build every Linux and Windows package on each push, and
  publish them to a GitHub release for `v*` tags.
