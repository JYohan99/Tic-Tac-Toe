import { WINNER_CONBO } from '../constantes.js';

export const checkWinner = (boardToCheack) => {
  //revisar todas las combinaciones ganadoras
  for (const combo of WINNER_CONBO) {
    const [a, b, c] = combo;
    if (
      boardToCheack[a] &&
      boardToCheack[a] == boardToCheack[b] &&
      boardToCheack[a] == boardToCheack[c]
    ) {
      return boardToCheack[a];
    }
  }
  //si no hay ganador
  return null;
};


export const checkEndGame = (newBoard) => {
  //revisamos si hay un empate
  return newBoard.every((square) => square != null);
};