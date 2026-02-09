// src/components/Stats.js
import React from "react";
import { useSelector } from "react-redux";

const Stats = () => {
  const stats = useSelector((state) => state.game.stats);

  // Рахуємо середній час (захист від ділення на нуль)
  const avgTime =
    stats.wins > 0 ? (stats.totalTime / stats.wins).toFixed(2) : 0;

  return (
    <div
      style={{ border: "1px solid #ccc", padding: "10px", marginTop: "20px" }}
    >
      <h3>Статистика</h3>
      <p>Перемог: {stats.wins}</p>
      <p>
        Найкращий час:{" "}
        {stats.bestTime === Infinity ? "-" : stats.bestTime.toFixed(2)} с
      </p>
      <p>Середній час: {avgTime} с</p>
    </div>
  );
};

export default Stats;
