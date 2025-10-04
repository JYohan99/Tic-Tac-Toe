export const saveGamerToStorage = ({ board, turno }) => {
  //guardar partida
  window.localStorage.setItem('board', JSON.stringify(board));
  window.localStorage.setItem('turno', turno);
};

export const resetGamerStorage = () => {
  window.localStorage.removeItem('board');
  window.localStorage.removeItem('turno');
};
