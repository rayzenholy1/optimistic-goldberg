// src/components/Board.js
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { moveTile } from "../store/gameSlice";

const Board = () => {
  const board = useSelector((state) => state.game.board);
  const dispatch = useDispatch();

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 60px)",
        gap: "5px",
      }}
    >
      {board.map((tile, index) => (
        <div
          key={index}
          onClick={() => dispatch(moveTile(index))}
          style={{
            width: "60px",
            height: "60px",
            background: tile === 0 ? "#ccc" : "#007bff",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "20px",
            cursor: tile === 0 ? "default" : "pointer",
            visibility: tile === 0 ? "hidden" : "visible", // Ховаємо 0
          }}
        >
          {tile}
        </div>
      ))}
    </div>
  );
};

export default Board;
