#!/usr/bin/env bash
# Capture README screenshots of RustSteam in demo mode (sample data, no
# sign-in) on a virtual X display with software OpenGL.
#
# Usage: screenshots.sh PATH_TO_RUSTSTEAM OUT_DIR
set -uo pipefail

bin=$(realpath "$1")
out=$(realpath -m "$2")
mkdir -p "$out"
export LIBGL_ALWAYS_SOFTWARE=1
export WINIT_UNIX_BACKEND=x11
unset WAYLAND_DISPLAY

# Each shot gets a fresh home, so no settings carry between pages.
shoot() {
    local name=$1 wait=$2
    shift 2
    local home
    home=$(mktemp -d)
    HOME="$home" XDG_CONFIG_HOME="$home/.config" XDG_DATA_HOME="$home/.local/share" XDG_CACHE_HOME="$home/.cache" \
        xvfb-run -a -s "-screen 0 1600x1000x24" bash -c '
            "$0" --demo "$@" >"'"$out/$name.log"'" 2>&1 &
            app=$!
            sleep '"$wait"'
            import -window root "'"$out/$name-raw.png"'"
            kill "$app" 2>/dev/null
            sleep 1
            kill -9 "$app" 2>/dev/null
            true
        ' "$bin" "$@"
    if [[ -s "$out/$name-raw.png" ]]; then
        # Drop the empty X root around the window.
        convert "$out/$name-raw.png" -trim +repage "$out/$name.png"
        rm -f "$out/$name-raw.png"
        echo "captured $name"
    else
        echo "::warning::no screenshot for $name (see $name.log)"
    fi
    rm -rf "$home"
}

shoot library 30 --page=library
shoot store 45 --page=store
shoot profile 35 --page=profile
shoot inventory 35 --page=inventory
shoot bigpicture 35 --bigpicture=window
ls -la "$out"
