import { useState } from 'react';
import './App.css';
import checkWinner from './checkWinner';

function App() {
  const [cells,setCells]=useState(Array(9).fill(null));
  const [currentPlayer,setCurrentPlayer]=useState("X");
  const [winner,setWinner]=useState(null);

  function resetGame(){
    setCells(Array(9).fill(null));
    setCurrentPlayer("X");
    setWinner(null);
  }

  function handleClick(index){
   if (cells[index] ||winner) return;
    const newCells=[...cells];
    newCells[index]=currentPlayer;
    setCells(newCells);
    const result=checkWinner(newCells);
    const isDraw=!result && !newCells.includes(null);
    if(result || isDraw){
      setWinner(result ?? "Draw");
      setTimeout(() => {
        alert(result?`Player ${result} Wins`:"Its A Draw");
        resetGame();
      }, 800);
    }else{
       setCurrentPlayer(p=>(p==="X"?"O":"X"));
    }
  }

  return(
    <>
      <h1>Tic Tac Toe Game</h1>
      <div className='board'>
        {cells.map((cell,index)=>{
          return(
           <div key={index} className={cell==="X"?"cell player-x":
                                        cell==="O"?"cell player-o":
                                        "cell"} 
                             onClick={()=>handleClick(index)}>
             {cell}
           </div>
          );
        })}
      </div>
    </>
  );
}

export default App;
