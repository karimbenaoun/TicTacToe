import { useState } from "react";
import "./App.css";

function Square({ value, onSquareClick }) {
  return (
    <button
      className="square"
      onClick={onSquareClick}
      style={{
        width: "60px",
        height: "60px",
        fontSize: "24px",
        fontWeight: "bold",
        marginRight: "-1px",
        marginTop: "-1px",
        padding: "0",
      }}
    >
      {value}
    </button>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [2, 5, 8],
    [6, 7, 8],
    [0, 3, 6],
    [3, 4, 5],
    [1, 4, 7],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let line of lines) {
    const [a, b, c] = line;
    if (squares[a] && squares[a] === squares[b] && squares[b] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
function calculateDraw(squares) {
  const allSquaresFilled = squares.every((square) => square !== null);
  if (allSquaresFilled && !calculateWinner(squares)) {
    return true;
  }
  return false;
}
function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  function ResetGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }
  const winner = calculateWinner(squares);
  const draw = calculateDraw(squares);
  let status;
  if (winner) {
    status = "Winner: " + winner + "  🎉";
  } else if (!draw) {
    status = "Next Player is: " + (xIsNext ? "X" : "O");
  } else {
    status = "Draw 🤝";
  }
  function handleClick(i) {
    if (squares[i] || winner) {
      return;
    }
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  return (
    <div
      className="status"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
        padding: "20px",
      }}
    >
      <h2 style={{ margin: 0 }}>{status}</h2>
      <div
        className="board"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 60px)",
          gridTemplateRows: "repeat(3, 60px)",
        }}
      >
        {squares.map((value, index) => (
          <Square
            key={index}
            value={value}
            onSquareClick={() => handleClick(index)}
          />
        ))}
      </div>
      <button
        className="reset"
        onClick={ResetGame}
        style={{
          backgroundColor: "#e74c3c",
          color: "white",
          padding: "10px 20px",
          fontSize: "24px",
          hover: "white",
        }}
      >
        Reset game 🔄
      </button>
    </div>
  );
}

function App() {
  const [count, setCount] = useState(0);

  return <Board />;
}

export default App;
