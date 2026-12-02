// Settings modal: global preferences (BGM, sound FX, app theme).
// Rendered conditionally; unmounted on close.
import React from "react";
import { X, Music, Volume2, Moon, Sun } from "lucide-react";

/** Props: bgmOn, soundOn, darkMode, onToggleBgm(), onToggleSound(), onToggleMode(), onClose(). */
export default function SettingsModal({ bgmOn, soundOn, darkMode, onToggleBgm, onToggleSound, onToggleMode, onClose }) {
    return (
        <div className="screen-enter settings-overlay" role="presentation" onClick={onClose}>
            <div className="settings-card" role="dialog" aria-label="Pengaturan" onClick={(e) => e.stopPropagation()}>
                <div className="settings-card__header">
                    <h2>Pengaturan</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Tutup pengaturan"
                        className="settings-card__close">
                        <X size={18} aria-hidden="true" />
                    </button>
                </div>

                <div className="settings-options">
                    <button
                        type="button"
                        onClick={onToggleBgm}
                        aria-pressed={bgmOn}
                        className="settings-option">
                        <span className="settings-option__label">
                            <Music size={18} aria-hidden="true" />
                            Musik Latar (BGM)
                        </span>
                        <span className={`settings-option__value${bgmOn ? " is-on" : ""}`}>{bgmOn ? "On" : "Off"}</span>
                    </button>

                    <button
                        type="button"
                        onClick={onToggleSound}
                        aria-pressed={soundOn}
                        className="settings-option">
                        <span className="settings-option__label">
                            <Volume2 size={18} aria-hidden="true" />
                            Efek Suara
                        </span>
                        <span className={`settings-option__value${soundOn ? " is-on" : ""}`}>{soundOn ? "On" : "Off"}</span>
                    </button>

                    <button
                        type="button"
                        onClick={onToggleMode}
                        aria-pressed={darkMode}
                        className="settings-option">
                        <span className="settings-option__label">
                            {darkMode ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
                            Mode Gelap
                        </span>
                        <span className={`settings-option__value${darkMode ? " is-on" : ""}`}>{darkMode ? "On" : "Off"}</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
