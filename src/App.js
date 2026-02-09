import React from "react";
import "./styles.css";

// Імпортуємо наші компоненти
import Board from "./components/Board";
import GameControl from "./components/GameControl";
import Stats from "./components/Stats";

export default function App() {
  return (
    <div className="App" style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Гра "П'ятнашки"</h1>

      {/* 1. Спочатку таймер і кнопки */}
      <GameControl />

      {/* 2. Потім ігрове поле */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Board />
      </div>

      {/* 3. Внизу статистика */}
      <Stats />
    </div>
  );
}
