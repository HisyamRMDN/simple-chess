import React from "react";
import { ArrowUpRight, Settings } from "lucide-react";
import stillChessLogo from "../../assets/screenshot/still_chess.png";

const PREVIEW = ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜", "♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟", "♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙", "♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"];

/** Landing page with a small chessboard preview and direct entry to game setup. */
export default function LandingMenu({ onPlay, onSettings }) {
    return (
        <div className="landing screen-enter">
            <header className="landing__nav">
                <a className="landing__brand" href="#home" aria-label="Still Chess home">
                    <span className="landing__brand-logo" aria-hidden="true">
                        <img src={stillChessLogo} alt="" />
                    </span>
                </a>
                <button className="landing__settings" type="button" onClick={onSettings}>
                    <Settings size={16} /> Preferences
                </button>
            </header>
            <main className="landing__content" id="home">
                <section className="landing__copy">
                    <p className="eyebrow">
                        <span /> YOUR NEXT MOVE STARTS HERE
                    </p>
                    <h1>
                        Make
                        <br />
                        <em>your move.</em>
                    </h1>
                    <p className="landing__description">A quiet place to think, play, and get better. Challenge Stockfish or bring a friend to the board.</p>
                    <div className="landing__actions">
                        <button type="button" className="landing__play" onClick={onPlay}>
                            Set up a game <ArrowUpRight size={18} />
                        </button>
                        <span className="landing__note">No account. Just chess.</span>
                    </div>
                    <div className="landing__meta">
                        <span>
                            01 <b>Play solo</b>
                        </span>
                        <span>
                            02 <b>Play together</b>
                        </span>
                        <span>
                            03 <b>Find your rhythm</b>
                        </span>
                    </div>
                </section>
                <section className="landing__art" aria-label="Chessboard preview">
                    <div className="landing__art-caption">
                        <span>THE BOARD IS YOURS</span>
                        <span>EST. 2024</span>
                    </div>
                    <div className="landing__board">
                        {PREVIEW.map((piece, i) => (
                            <div key={i} className={`landing__square ${(Math.floor(i / 8) + (i % 8)) % 2 ? "is-dark" : "is-light"}`}>
                                <span className={i < 16 ? "is-black" : "is-white"}>{piece}</span>
                            </div>
                        ))}
                    </div>
                    <div className="landing__art-footer">
                        <span>WHITE TO MOVE</span>
                        <span>♙ &nbsp; 0 — 0 &nbsp; ♟</span>
                    </div>
                </section>
            </main>
            <footer className="landing__footer">
                <span>BUILT FOR THE LOVE OF THE GAME</span>
                <span>♟ &nbsp; TAKE YOUR TIME</span>
            </footer>
        </div>
    );
}
