Berikut versi lengkap `README.md` dalam bahasa Inggris untuk repositori `[https://github.com/FallFall1010/simple-capslock-numlock-indicator](https://github.com/FallFall1010/simple-capslock-numlock-indicator)`, disesuaikan dengan ikon biru muda (**Caps Lock**), merah (**Num Lock**), cara instalasi, kustomisasi, serta aturan lisensi kode & *artwork*-mu:

```markdown
# Simple Caps Lock & Num Lock Indicator (GNOME Shell X11)

A lightweight GNOME Shell extension for **X11** sessions that displays separate top-bar indicators when **Caps Lock** (light blue padlock icon) or **Num Lock** (red padlock icon) is active[cite: 2, 3].

## Indicator Behavior

- **Caps Lock ON:** Displays a **light blue** padlock icon in the top bar[cite: 2].
- **Num Lock ON:** Displays a **red** padlock icon in the top bar[cite: 3].
- **Both OFF:** Both indicators automatically hide to keep your top bar clean.

## Prerequisites

- Desktop session running on **X11** (Wayland is not supported by `xset`).
- **GNOME Shell** `45`–`49` (edit `shell-version` in `metadata.json` if needed).
- `xset` utility installed (`x11-xserver-utils` on Debian/Ubuntu/Pop!_OS):

```bash
sudo apt update && sudo apt install -y x11-xserver-utils

```

## Installation

1. **Clone the repository:**

```bash
git clone [https://github.com/FallFall1010/simple-capslock-numlock-indicator.git](https://github.com/FallFall1010/simple-capslock-numlock-indicator.git)
cd simple-capslock-numlock-indicator

```

2. **Install the extension:**
* **Option A — Using `install.sh` (if included in the repo):**
```bash
chmod +x install.sh
./install.sh

```


* **Option B — Manual copy:**
```bash
mkdir -p ~/.local/share/gnome-shell/extensions/lock-indicator@fallfall
cp -r lock-indicator@fallfall/* ~/.local/share/gnome-shell/extensions/lock-indicator@fallfall/

```




3. **Reload GNOME Shell (X11):**
* Press `Alt` + `F2` (or `Alt` + `Fn` + `F2` on some laptops), type `r`, and press `Enter`.
* Alternatively, **Log Out** and **Log In** again to your X11 session.


4. **Enable the extension:**

```bash
gnome-extensions enable lock-indicator@fallfall
gnome-extensions info lock-indicator@fallfall

```

## Customizing Icons

The icon assets are stored inside `lock-indicator@fallfall/icons/`:

* `capslock.png` — Caps Lock indicator (default: light blue)


* `numlock.png` — Num Lock indicator (default: red)



You can replace these PNG files with your own transparent or semi-transparent icons, then reload GNOME Shell (`Alt` + `F2` → `r`) to apply the changes.

## License & Attribution

* **Source Code:** Licensed under the **MIT License** (see `LICENSE` for details).
* **Artwork & Icons:** Licensed separately for **personal and non-profit use only**.
* Commercial or monetized use requires explicit written permission from **FallFall** via X: [@ArcanaChandra](https://x.com/ArcanaChandra).
* Inclusion in any icon pack, theme pack, bundle, or distribution must credit the author and link back to this repository: `https://github.com/FallFall1010/simple-capslock-numlock-indicator`.

## Screenshot
