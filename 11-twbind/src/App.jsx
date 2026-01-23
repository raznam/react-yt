import React from "react";

const App=()=>{

  const [title, settitle] = useState('sahil')

  const submitHandler=(e)=>{
    e.preventDefault()  /**Form Handling*/
    console.log('Form Submitted');
  }


  return(
    <div>
      <form onSubmit={(e)=>{
        submitHandler(e)
        }}>
        <input type="text" placeholder="Enter your Name"
        value={title}
        onChange={(e)=>{
          settitle(e.target.value);
        }}></input>
        <button>submit</button>
      </form>
    </div>
  )
}

export default App