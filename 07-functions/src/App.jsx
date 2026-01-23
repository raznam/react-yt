import React from "react";

/*
const App=()=>{

  function btnClicked(){
        console.log('button is clicked');
      }
  function mouse(){
    console.log('Mouse entered');
  }

  return (
    <div>
      <h1>Hello Sahil</h1>
      <button onClick={btnClicked}>Click Here</button>
      <button onMouseEnter={mouse}>Mouse Button</button>
    </div>
  )
}
*/

const App=()=>{

  function btnClicked(){
        console.log('button is clicked');
      }
  function typing(val){
    console.log(val);
  }

  

  return (
    <div>
    <input onChange={function(ele){
      typing(ele.target.value);
    }} type="text" placeholder='Enter Name'></input>
    </div>
  )
}


export default App