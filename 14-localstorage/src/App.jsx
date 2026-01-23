import React from "react";

const App=()=>{
  /*sessionStorage.clear();
  localStorage.clear(); 
  localStorage.setItem('user','Sahil') //set item value 

  const user=localStorage.getItem('user')
  localStorage.removeItem('user')
  localStorage.clear();
  console.log(user);
  */



  const user={
    username: 'Sahil',
    age:22,
    city: 'Goa'
  }
  //console.log(user); //object format

  localStorage.setItem('user', JSON.stringify(user));

  const user1=localStorage.getItem('user')

  console.log(user1); //string {"sahil, 22, Goa"}

  const user2=JSON.parse(localStorage.getItem('user'));
  console.log(user2); //obj format

  localStorage.clear();
  return(
    <div>
      App
    </div>
  )
}

export default App