import React from "react";

const App=()=>{

  const submitHandler=(e)=>{
    e.preventDefault()  /**Form Handling*/
    console.log('Form Submitted');
  }


  return(
    <div>
      <form onSubmit={(e)=>{
        submitHandler(e)
        }}>
        <input type="text" placeholder="Enter your Name"></input>
        <button>submit</button>
      </form>
    </div>
  )
}

export default App