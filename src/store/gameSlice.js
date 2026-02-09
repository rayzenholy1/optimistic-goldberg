import { createSlice } from "@reduxjs/toolkit";

const solvedState = Array.from({ length: 15 }, (_, i) => i + 1).concat(0);

const shuffleBoard = () => {
  let board = [...solvedState];
  let emptyIdx = 15;

  for (let i = 0; i < 100; i++) {
    const moves = [];
    if (emptyIdx % 4 > 0) moves.push(emptyIdx - 1); // Left
    if (emptyIdx % 4 < 3) moves.push(emptyIdx + 1); // Right
    if (emptyIdx >= 4) moves.push(emptyIdx - 4); // Up
    if (emptyIdx < 12) moves.push(emptyIdx + 4); // Down

    const randomMove = moves[Math.floor(Math.random() * moves.length)];
    [board[emptyIdx], board[randomMove]] = [board[randomMove], board[emptyIdx]];
    emptyIdx = randomMove;
  }
  return board;
};

const gameSlice = createSlice({
  name: "game",
  initialState: {
    board: solvedState,
    isGameActive: false,
    startTime: null,
    endTime: null,
    timeLimit: 0, // 0 = без ліміту (Завдання 3)
    stats: { wins: 0, bestTime: Infinity, totalTime: 0 }, // Завдання 4
  },
  reducers: {
    startGame: (state, action) => {
      state.board = shuffleBoard();
      state.isGameActive = true;
      state.startTime = Date.now();
      state.endTime = null;
      state.timeLimit = action.payload || 0;
    },
    moveTile: (state, action) => {
      if (!state.isGameActive) return;

      const idx = action.payload; // Індекс натиснутої плитки
      const val = state.board[idx];
      const emptyIdx = state.board.indexOf(0);

      const isAdjacent =
        [idx - 1, idx + 1, idx - 4, idx + 4].includes(emptyIdx) &&
        Math.abs((idx % 4) - (emptyIdx % 4)) +
          Math.abs(Math.floor(idx / 4) - Math.floor(emptyIdx / 4)) ===
          1;

      if (isAdjacent) {
        state.board[emptyIdx] = val;
        state.board[idx] = 0;

        if (JSON.stringify(state.board) === JSON.stringify(solvedState)) {
          state.isGameActive = false;
          state.endTime = Date.now();

          const duration = (state.endTime - state.startTime) / 1000;
          state.stats.wins += 1;
          state.stats.totalTime += duration;
          if (duration < state.stats.bestTime) state.stats.bestTime = duration;
        }
      }
    },
    stopGame: (state) => {
      state.isGameActive = false;
    },
  },
});

export const { startGame, moveTile, stopGame } = gameSlice.actions;
export default gameSlice.reducer;
