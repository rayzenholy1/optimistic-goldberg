// src/components/GameControl.js
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { startGame, stopGame } from "../store/gameSlice"; // Імпортуємо дії

const GameControl = () => {
  const { isGameActive, startTime, timeLimit } = useSelector(
    (state) => state.game
  );
  const dispatch = useDispatch();

  const [currentTime, setCurrentTime] = useState(0);
  const [inputLimit, setInputLimit] = useState(0); // Локальний стейт для інпуту часу

  // Логіка таймера
  useEffect(() => {
    let interval;
    if (isGameActive) {
      interval = setInterval(() => {
        const now = Date.now();
        const elapsed = (now - startTime) / 1000;
        setCurrentTime(elapsed);

        // Якщо задано ліміт часу і ми його перевищили
        if (timeLimit > 0 && elapsed >= timeLimit) {
          alert("Час вийшов! Ви програли.");
          dispatch(stopGame());
        }
      }, 100);
    } else {
      // Якщо гра не активна, скидаємо таймер на 0 (або залишаємо як є)
      if (!startTime) setCurrentTime(0);
    }
    return () => clearInterval(interval);
  }, [isGameActive, startTime, timeLimit, dispatch]);

  const handleStart = () => {
    // Передаємо ліміт часу (в секундах) у Redux
    dispatch(startGame(Number(inputLimit)));
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>Час: {currentTime.toFixed(1)} сек</h2>

      {!isGameActive && (
        <div style={{ marginBottom: "10px" }}>
          <label>Ліміт часу (0 - без ліміту): </label>
          <input
            type="number"
            value={inputLimit}
            onChange={(e) => setInputLimit(e.target.value)}
            style={{ width: "50px", marginRight: "10px" }}
          />
          <button onClick={handleStart}>Почати нову гру</button>
        </div>
      )}

      {isGameActive && (
        <button onClick={() => dispatch(stopGame())}>Здатися</button>
      )}
    </div>
  );
};

export default GameControl;
