import { Square } from '../square/Square'
import { useState } from 'react';
import style from './board.module.css'
import yuri from '../../assets/yuri.png'
import porcada from '../../assets/porcada.png'


export default function Board() {
  const [xIsNext, setXIsNext] = useState(true);
  const [squares, setSquares] = useState(Array(9).fill(null));
  
  function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
   
  function handleClick(i) {
      const nextSquares = squares.slice();
      
      if (xIsNext) {
          nextSquares[i] = yuri;
    } else {
            nextSquares[i] = porcada;
    }
    
       if (squares[i] || calculateWinner(squares)) {
           return;
       }
        
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  
  let winner = calculateWinner(squares);
  let status;

  if(winner == yuri) {
    winner = "Grandioso Poderoso Timão"
  } else if(winner == porcada) {
    winner = "Porcada sortuda"
  } else {
    winner = ""
  }

  if (winner) {
    status = "Ganhador: " + winner;
    alert(status)
  } else {
    status = "Proximo jogador: " + (xIsNext ? "Timão" : "Porcada");
  }


  return (
    <>
      <div className="status">{status}</div>
      <div className={style.board}>
            <Square value={squares[0]} onSquareClick={() => handleClick(0)}/>
            <Square value={squares[1]} onSquareClick={() => handleClick(1)}/>
            <Square value={squares[2]} onSquareClick={() => handleClick(2)}/>
            <Square value={squares[3]} onSquareClick={() => handleClick(3)}/>
            <Square value={squares[4]} onSquareClick={() => handleClick(4)}/>
            <Square value={squares[5]} onSquareClick={() => handleClick(5)}/>
            <Square value={squares[6]} onSquareClick={() => handleClick(6)}/>
            <Square value={squares[7]} onSquareClick={() => handleClick(7)}/>
            <Square value={squares[8]} onSquareClick={() => handleClick(8)}/>
      </div>
    </>
  );
}