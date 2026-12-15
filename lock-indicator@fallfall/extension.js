import Gio from 'gi://Gio';
import GLib from 'gi://GLib';
import St from 'gi://St';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import * as PanelMenu from 'resource:///org/gnome/shell/ui/panelMenu.js';
import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';

function readLockStates() {
    try {
        const [ok, out] = GLib.spawn_command_line_sync('xset q');
        if (!ok || !out) return { caps: false, num: false };
        const text = new TextDecoder().decode(out);
        const capsMatch = text.match(/Caps Lock:\s+(on|off)/);
        const numMatch = text.match(/Num Lock:\s+(on|off)/);
        return {
            caps: capsMatch ? capsMatch[1] === 'on' : false,
            num: numMatch ? numMatch[1] === 'on' : false,
        };
    } catch (_e) {
        return { caps: false, num: false };
    }
}

export default class LockIndicatorExtension extends Extension {
    _makeButton(role, filename) {
        const btn = new PanelMenu.Button(0.0, role, true);
        const iconPath = `${this.path}/icons/${filename}`;
        const gicon = Gio.FileIcon.new(Gio.File.new_for_path(iconPath));
        const icon = new St.Icon({
            gicon,
            icon_size: 16,
            style_class: 'system-status-icon',
        });
        btn.add_child(icon);
        btn.visible = false;
        return btn;
    }

    enable() {
        this._capsBtn = this._makeButton('caps-lock-indicator', 'capslock.png');
        this._numBtn = this._makeButton('num-lock-indicator', 'numlock.png');

        Main.panel.addToStatusArea('caps-lock-indicator', this._capsBtn, 0, 'right');
        Main.panel.addToStatusArea('num-lock-indicator', this._numBtn, 1, 'right');

        const update = () => {
            const state = readLockStates();
            if (this._capsBtn) this._capsBtn.visible = state.caps;
            if (this._numBtn) this._numBtn.visible = state.num;
            return GLib.SOURCE_CONTINUE;
        };

        update();
        this._timerId = GLib.timeout_add(GLib.PRIORITY_DEFAULT, 150, update);
    }

    disable() {
        if (this._timerId) {
            GLib.source_remove(this._timerId);
            this._timerId = null;
        }
        if (this._capsBtn) {
            this._capsBtn.destroy();
            this._capsBtn = null;
        }
        if (this._numBtn) {
            this._numBtn.destroy();
            this._numBtn = null;
        }
    }
}