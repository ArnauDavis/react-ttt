import { useState } from 'react'
import Square from "../src/components/Square"
import calculateWinner from '../src/helperFunctions/CalculateWinner';

export default function Board({ xIsNext, squares, onPlay }) {
    function handleClick(i) {
      if (squares[i] || calculateWinner(squares)) {
        return;
      }
      const nextSquares = squares.slice();
      if (xIsNext) {
        nextSquares[i] = "X";
      } else {
        nextSquares[i] = "O";
      }
      onPlay(nextSquares);
      }
        const winner = calculateWinner(squares);
    let status;
    if (winner) {
      status = "Winner: " + winner;
    } else {
      status = "Next player: " + (xIsNext ? "X" : "O");
    } 
    let gamCon = []
    for(let i=0;i<3;i++){
      let gamSqu = []
          for(let j=0;j<3;j++){
            gamSqu.push(<Square key={i * 3 + j} value={squares[i * 3 + j]} onSquareClick={() => handleClick(i * 3 + j)} />)
          }
          gamCon.push(
        <div key={i} className='board-row'>
          {gamSqu}
        </div>
      )
    }  
  return (
        <>
        <div className="status">{status}</div>
        {gamCon}
    </>
  );
}

