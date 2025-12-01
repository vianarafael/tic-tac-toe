import { useState, useEffect } from 'react'

export default function Board({ board, setBoard }) {

  const [isX, setIsX] = useState(true)
  console.log(board)

  return (
    <>
    <Row isX={isX} setIsX={setIsX} row={0} onSetBoard={setBoard} board={board} />
    <Row isX={isX} setIsX={setIsX} row ={1} onSetBoard={setBoard} board={board} />
    <Row isX={isX} setIsX={setIsX} row={2} onSetBoard={setBoard}  board={board} />    
    </>
  )
}

function Row({isX, setIsX, onSetBoard, row, board }) {
  return (
    <div className="row">
    <Square isX={isX} setIsX={setIsX} square={0} row={row} onSetBoard={onSetBoard} board={board}  />
    <Square isX={isX} setIsX={setIsX} square={1} row={row} onSetBoard={onSetBoard}   board={board}  />
    <Square isX={isX} setIsX={setIsX} square={2} row={row} onSetBoard={onSetBoard}  board={board}  />
    </div>
  )
}

function Square({isX, setIsX, square, row, onSetBoard, board }) {

  useEffect(() => {
    const winner = calculateWinner(board)
    console.log(winner)

  }, [board])

  function handleClick() {
    onSetBoard(prev => {
      const next = prev.map(r => [...r])
      next[row][square] = isX ? "X" : "O"
      return next
    })
    setIsX(prev => !prev)
  }
  return (
    <div className="square" onClick={handleClick}>{ board[row][square] }</div>
  )
}

function calculateWinner(board) {
  // horizontal
  let isAllX = false;
  let isAllO = false;
  for (let i = 0; i < board.length; i++) {
    isAllX =  board[i].every(square => square === "X")
    isAllO =  board[i].every(square => square === "O")

    if (isAllX || isAllO) return true
  }

  // vertical 
  for (let col = 0; col < board.length; col++) {
    const column = []
    for (let row = 0; row < board.length; row++) {
      column.push(board[row][col])
    }
    console.log("col", column)
    isAllX = column.every((square) => square === "X")
    isAllO = column.every((square) => square === "O")
    
    if (isAllX || isAllO) return true
  }

  // diagonal
  isAllX = [board[0][0], board[1][1], board[2][2]].every(square => square === "X")
  isAllO =  [board[0][0], board[1][1], board[2][2]].every(square => square === "O")

  if (isAllX || isAllO) return true
  
  isAllX = [board[0][2], board[1][1], board[2][0]].every(square => square === "X")
  isAllO =  [board[0][2], board[1][1], board[2][0]].every(square => square === "O")

  if (isAllX || isAllO) return true
  return false
}
