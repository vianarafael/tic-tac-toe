import logo from './logo.svg';
import './App.css';
import Board from './components/Board'
import HistoryNavigation from './components/HistoryNavigation'
import { useState } from 'react'

function App() {
  const [board, setBoard] = useState([
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
  ])
  
  return (
    <div className="App">
      <Board board={board} setBoard={setBoard} />
      <HistoryNavigation />
    </div>
  );
}

export default App;
