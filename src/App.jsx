import { useState } from 'react';

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], 
      [0, 3, 6], [1, 4, 7], [2, 5, 8], 
      [0, 4, 8], [2, 4, 6]             
    ];
    for (let line of lines) {
      const [a, b, c] = line;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every(square => square !== null);

  const handleClick = (index) => {
    if (board[index] || winner) return; 
    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white p-4 font-sans">
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl flex flex-col items-center max-w-md w-full">
        
        <h1 className="text-4xl font-extrabold mb-2 text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-500 tracking-wider">
          TIC-TAC-TOE
        </h1>
        <p className="text-xs text-slate-500 uppercase tracking-widest mb-6">React & Tailwind Edition</p>
        
        <div className="mb-8 px-6 py-2 bg-slate-950 rounded-full border border-slate-800 text-sm font-semibold shadow-inner min-w-50 text-center">
          {winner ? (
            <span className="text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.3)] animate-pulse">
              Winner: {winner} 🎉
            </span>
          ) : isDraw ? (
            <span className="text-amber-400">It's a Draw! 🤝</span>
          ) : (
            <span className="text-slate-400">
              Next Turn: <span className={isXNext ? "text-cyan-400 font-bold" : "text-fuchsia-400 font-bold"}>{isXNext ? 'X' : 'O'}</span>
            </span>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3 bg-slate-950 p-4 rounded-2xl border border-slate-800 shadow-inner">
          {board.map((value, index) => (
            <button
              key={index}
              onClick={() => handleClick(index)}
              className={`w-24 h-24 text-4xl font-black flex items-center justify-center rounded-xl transition-all duration-200 shadow-md transform active:scale-95
                ${!value ? 'bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:border-slate-700 cursor-pointer' : 'bg-slate-800 border border-slate-700'} 
                ${value === 'X' ? 'text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.4)]' : 'text-fuchsia-400 drop-shadow-[0_0_10px_rgba(232,121,249,0.4)]'}`}
            >
              {value}
            </button>
          ))}
        </div>

        <button
          onClick={resetGame}
          className="mt-8 w-full py-3 bg-linear-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold text-sm uppercase tracking-wider rounded-xl shadow-lg shadow-blue-900/30 transform hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
        >
          Reset Match
        </button>
        
      </div>
    </div>
  );
}