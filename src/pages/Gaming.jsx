import React, { useState } from 'react';
import { motion } from 'framer-motion';

const TicTacToe = () => {
    const [board, setBoard] = useState(Array(9).fill(null));
    const [isXNext, setIsXNext] = useState(true);
    const winner = calculateWinner(board);

    function handleClick(i) {
        if (board[i] || winner) return;
        const nextBoard = board.slice();
        nextBoard[i] = isXNext ? 'X' : 'O';
        setBoard(nextBoard);
        setIsXNext(!isXNext);
    }

    function calculateWinner(squares) {
        const lines = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6],
        ];
        for (let i = 0; i < lines.length; i++) {
            const [a, b, c] = lines[i];
            if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
                return squares[a];
            }
        }
        return null;
    }

    return (
        <div className="flex flex-col items-center justify-center p-6 bg-zinc-900 rounded-xl border border-zinc-700">
            <div className="grid grid-cols-3 gap-2 mb-4">
                {board.map((square, i) => (
                    <button
                        key={i}
                        className="w-16 h-16 bg-black border border-zinc-700 text-3xl font-bold flex items-center justify-center text-[#D3FD50] hover:bg-zinc-800 transition-colors"
                        onClick={() => handleClick(i)}
                    >
                        {square}
                    </button>
                ))}
            </div>
            <div className="text-[#D3FD50] font-[font2] uppercase tracking-widest">
                {winner ? `Winner: ${winner}` : `Next: ${isXNext ? 'X' : 'O'}`}
            </div>
            <button
                onClick={() => setBoard(Array(9).fill(null))}
                className="mt-4 text-xs uppercase text-zinc-500 hover:text-white underline"
            >
                Reset Game
            </button>
        </div>
    );
};

const GameCard = ({ title, status, Component }) => (
    <div className="relative group overflow-hidden bg-zinc-900 border border-zinc-800 rounded-2xl aspect-square flex flex-col items-center justify-center hover:border-[#D3FD50] transition-colors duration-300">
        {Component ? (
            <Component />
        ) : (
            <div className="text-center p-6">
                <h3 className="text-2xl font-[font2] uppercase text-zinc-800 group-hover:text-zinc-600 transition-colors">{title}</h3>
                <span className="absolute top-4 right-4 text-[10px] uppercase border border-zinc-700 px-2 py-1 rounded text-zinc-500">{status}</span>
            </div>
        )}
        {!Component && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[#D3FD50] uppercase tracking-widest text-sm">Coming Soon</span>
            </div>
        )}
    </div>
);

const Gaming = () => {
    return (
        <div className="min-h-screen bg-black text-white pt-32 px-6 lg:px-20">
            <div className="mb-20">
                <h1 className="text-[12vw] lg:text-[8vw] uppercase leading-none text-[#D3FD50] font-[font2] mb-6">
                    Arcade
                </h1>
                <p className="text-xl font-[font1] text-zinc-400 max-w-2xl">
                    A collection of experimental micro-games and frontend challenges.
                    <br /> <span className="text-sm opacity-50 uppercase tracking-widest">Work in progress</span>
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
                <GameCard title="Tic Tac Toe" status="Live" Component={TicTacToe} />
                <GameCard title="Snake" status="Building..." />
                <GameCard title="Memory" status="Planned" />
                <GameCard title="Breakout" status="Planned" />
                <GameCard title="Space" status="Planned" />
                <GameCard title="Glitch" status="Planned" />
            </div>
        </div>
    );
};

export default Gaming;
