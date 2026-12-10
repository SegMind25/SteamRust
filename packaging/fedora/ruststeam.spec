# Package the Ubuntu 22.04 build without stripping or modifying its binaries.
%global __os_install_post %{nil}
%global _build_id_links none
%global debug_package %{nil}

Name:           ruststeam
Version:        %{ruststeam_version}
Release:        1
Summary:        Unofficial Steam client written in Rust
License:        MIT
URL:            https://github.com/SegMind25/SteamRust
Source0:        RustSteam-Linux-x86_64.tar.gz
ExclusiveArch:  x86_64
Requires:       libglvnd-glx, libxkbcommon, libxkbcommon-x11
Requires:       libX11, libXcursor, libXi, libXrandr, libwayland-client
Recommends:     (ffmpeg-free or ffmpeg)
Recommends:     pulseaudio-libs

%description
RustSteam is a native Steam client with store, library, downloads, friends
and chat, and game launching with Steam features.

%prep
%setup -q -n RustSteam-Linux-x86_64

%install
install -d "%{buildroot}/opt/ruststeam" "%{buildroot}%{_bindir}"
install -pm755 ruststeam steamhost libVkLayer_ruststeam_overlay.so libruststeam_htmlsurface.so ruststeam-html-helper "%{buildroot}/opt/ruststeam/"
if [ -f libSDL3.so.0 ]; then
    install -pm755 libSDL3.so.0 "%{buildroot}/opt/ruststeam/"
fi
for dll in steamclient64.dll steamclient32.dll; do
    if [ -f "$dll" ]; then
        install -pm644 "$dll" "%{buildroot}/opt/ruststeam/"
    fi
done
ln -s ../../opt/ruststeam/ruststeam "%{buildroot}%{_bindir}/ruststeam"
install -Dm644 icon-256.png "%{buildroot}%{_datadir}/icons/hicolor/256x256/apps/ruststeam.png"
install -Dm644 /dev/stdin "%{buildroot}%{_datadir}/applications/ruststeam.desktop" <<'DESKTOP'
[Desktop Entry]
Type=Application
Name=RustSteam
GenericName=Steam client
Comment=Unofficial Steam client written in Rust
Exec=ruststeam
Icon=ruststeam
Terminal=false
Categories=Game;
StartupWMClass=SteamInRust
DESKTOP

%files
%license LICENSE
%doc README.md
/opt/ruststeam/
%{_bindir}/ruststeam
%{_datadir}/applications/ruststeam.desktop
%{_datadir}/icons/hicolor/256x256/apps/ruststeam.png
