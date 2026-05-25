import Button from './component/button'
import './App.css'
import { use, useState } from 'react';

function App(){
  let btnData = [
    {
      text:"decrease",
      cl : "btn1"

    },
    {
      text :"increase",
      cl : "btn2"
    },
    {
      text : "reset",
      cl:"btn3"
    }
  ]
  let [counter , setCounter] = useState(0)

  let increaseFun = ()=>{
    setCounter(counter + 1)
  }

  let decreaseFun = ()=>{
    setCounter(counter - 1)
  }
  let resetFun = ()=>{
    setCounter(counter = 0)
  }
  return (
    
    <>
      <div  className="main">
        <div className="counter">{counter}</div>
        <div className="btn-container">
           {
              counter > 0 &&  (<Button onClick={decreaseFun} data = {btnData[0]} />)
           }
          <Button onClick={increaseFun} data = {btnData[1]} />
          {
              counter > 0 && (<Button onClick={resetFun} data = {btnData[2]} />)
          }
        </div>
      </div>
    </>
  )
  
}

export default App;
