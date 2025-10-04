import { useState } from 'react';
import confetti from 'canvas-confetti';

import { Square } from './componentes/Square.jsx';
import { TURNO } from './constantes.js';
import { checkWinner, checkEndGame } from './logic/board.js';
import { WinnerModal } from './componentes/WinnerModal.jsx';
import { saveGamerToStorage, resetGamerStorage } from './logic/storage.js';

function App() {
  const [board, setBoard] = useState(() => {
    const boardFromStorage = window.localStorage.getItem('board');
    if (boardFromStorage) return JSON.parse(boardFromStorage);
    return Array(9).fill(null);
  });

  const [turno, setTurno] = useState(() => {
    const turnoFromStorage = window.localStorage.getItem('turno');
    return turnoFromStorage ?? TURNO.X;
  });

  // null es que no hay ganador y false es que hay empate
  const [winner, setWinner] = useState(null);

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setTurno(TURNO.X);
    setWinner(null);

    resetGamerStorage();
  };

  const updateBoard = (index) => {
    // no actualizar esta posicion si ya tiene algo
    if (board[index] || winner) return;

    // actualizar el tablero
    const newBoard = [...board];
    newBoard[index] = turno;
    setBoard(newBoard);

    // cambiar el turno
    const newTurno = turno == TURNO.X ? TURNO.O : TURNO.X;
    setTurno(newTurno);

    //guardar partida
    saveGamerToStorage({ board: newBoard, turno: newTurno });
    window.localStorage.setItem('board', JSON.stringify(newBoard));
    window.localStorage.setItem('turno', newTurno);

    //revisar si hay ganador
    const newWinner = checkWinner(newBoard);
    if (newWinner) {
      confetti();
      setWinner(newWinner);
    } else if (checkEndGame(newBoard)) {
      setWinner(false);
    }
  };

  return (
    <main className="board">
      <h1>Tic Tac Toe</h1>
      <button onClick={resetGame}>Reset del juego</button>
      <section className="game">
        {board.map((_, index) => {
          return (
            <Square key={index} index={index} updateBoard={updateBoard}>
              {board[index]}
            </Square>
          );
        })}
      </section>
      <section className="turn">
        <Square isSelected={turno == TURNO.X}>{TURNO.X}</Square>
        <Square isSelected={turno == TURNO.O}>{TURNO.O}</Square>
      </section>

      <WinnerModal winner={winner} resetGame={resetGame} />
    </main>
  );
}

export default App;
