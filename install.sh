#!/usr/bin/env bash
set -e

EXT_UUID="lock-indicator@fallfall"
TARGET_DIR="$HOME/.local/share/gnome-shell/extensions/$EXT_UUID"

mkdir -p "$TARGET_DIR"
cp -r "./$EXT_UUID/"* "$TARGET_DIR/"

echo "Installed to $TARGET_DIR"
echo "Restart GNOME Shell (Alt+F2 -> r on X11, or Log Out/In), then run:"
echo "  gnome-extensions enable $EXT_UUID"