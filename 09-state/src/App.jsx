import React, { useState } from "react";

const App =()=>{
  
  const [num, setNum] = useState(10)
  const [arr, setArr] = useState([10,20,30])
  const [user, setuser] = useState('Sahil') /* Telling react */

  function changeNum(){
    const newArr =[...arr] /*obj ke liye {...arr} */
    newArr.push(99)
    setArr(newArr)
    setuser('Somu')
    setNum(30) /**react value set karde */
  }

  return (
    <div>
      <h1>Value of num is {num}<br/> Value of user {user}
      <br/> The value of Array is {arr}</h1>
      <button onClick={changeNum}>Click</button>
    </div>
  )
}

export default App