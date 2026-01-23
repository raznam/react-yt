import React from "react";
import Card from "./components/Card";

const App=()=>{
  return(
    <div className="parent">
      <Card user="Sanju" age={18} img='https://plus.unsplash.com/premium_photo-1669357657874-34944fa0be68?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170' /> {/*app se data pass - card*/}
      <Card user="Sahil" age={21} img='https://images.unsplash.com/photo-1626808642875-0aa545482dfb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687' />
      <Card user="Raj" age={22} img='https://images.unsplash.com/photo-1709884735017-114f4a31f944?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1229' />
    </div>
  )
}

export default App 