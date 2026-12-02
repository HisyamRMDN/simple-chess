// UI component: renders the 8x8 board with highlights (replaces ui.js).
import React, { useRef } from "react";

const PIECES = {
    w: { k: "♔", q: "♕", r: "♖", b: "♗", n: "♘", p: "♙" },
    b: { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" },
};

/** Board grid; props: board matrix, selectedSquare, legalTargets, checkSquare, lastMove, theme, flipped, onSquareClick. */
export default function Board({ board, selectedSquare, legalTargets, checkSquare, lastMove, theme, flipped, onSquareClick, disabled = false }) {
    const boardRef = useRef(null);
    const focusSquare = selectedSquare || lastMove?.to || (flipped ? "e7" : "e2");
    // Flip orientation: black at bottom shows ranks 1→8 and files h→a.
    const rows = flipped ? [...board].reverse() : board;
    return (
        <div ref={boardRef} className={`board board--${theme}`} role="grid" aria-label="Chess board" aria-readonly={disabled}>
            {rows.map((row, rowIndex) => {
                const cells = flipped ? [...row].reverse() : row;
                return cells.map((cell, colIndex) => {
                    // Map grid position back to real square name.
                    const rankIndex = flipped ? 7 - rowIndex : rowIndex;
                    const fileIndex = flipped ? 7 - colIndex : colIndex;
                    const name = "abcdefgh"[fileIndex] + (8 - rankIndex);
                    const isLight = (rankIndex + fileIndex) % 2 === 0;
                    let className = `square ${isLight ? "square--light" : "square--dark"}`;
                    if (name === selectedSquare) className += " square--selected";
                    if (legalTargets.includes(name)) className += " square--move";
                    if (name === checkSquare) className += " square--check";
                    // Highlight the last successful move (origin + destination).
                    // Yellow tint via inset overlay: blends over green/cream
                    // squares without covering the piece glyph above it.
                    // (Tailwind bg-yellow alone loses to .square--dark/light
                    // shorthand `background`, so the dedicated CSS class below
                    // guarantees the highlight is visible.)
                    if (lastMove && (name === lastMove.from || name === lastMove.to)) {
                        className += " bg-yellow-400/50 square--lastmove";
                    }
                    const pieceName = cell ? `${cell.color === "w" ? "White" : "Black"} ${({ k: "king", q: "queen", r: "rook", b: "bishop", n: "knight", p: "pawn" })[cell.type]}` : "empty";
                    const description = `${name}, ${pieceName}${name === selectedSquare ? ", selected" : ""}${legalTargets.includes(name) ? ", legal move" : ""}${name === checkSquare ? ", king in check" : ""}`;
                    function handleKeyDown(event) {
                        if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            if (!disabled) onSquareClick(name);
                            return;
                        }
                        const direction = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
                        if (!direction) return;
                        event.preventDefault();
                        const visualFile = colIndex + direction[0];
                        const visualRank = rowIndex + direction[1];
                        if (visualFile < 0 || visualFile > 7 || visualRank < 0 || visualRank > 7) return;
                        const targetFile = flipped ? 7 - visualFile : visualFile;
                        const targetRank = flipped ? visualRank : 7 - visualRank;
                        const target = `${"abcdefgh"[targetFile]}${targetRank + 1}`;
                        boardRef.current?.querySelector(`[data-square="${target}"]`)?.focus();
                    }
                    return (
                        <div key={name} data-square={name} className={className} role="gridcell" aria-label={description} aria-selected={name === selectedSquare} tabIndex={!disabled && name === focusSquare ? 0 : -1} onClick={() => !disabled && onSquareClick(name)} onKeyDown={handleKeyDown}>
                            {cell && <span className={`piece piece--${cell.color === "w" ? "white" : "black"}`}>{PIECES[cell.color][cell.type]}</span>}
                        </div>
                    );
                });
            })}
        </div>
    );
}
