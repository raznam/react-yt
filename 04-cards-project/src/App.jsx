import React from "react";
import {FileHeart} from 'lucide-react';
import Card from "./components/Card";



const App= ()=>{

const arr=[
  {
    user:'Samsung',
    age: 22,
    pay: '$90',
    time: '23 days ago'
  }, 
  {
    user:'Rihno',
    age: 32,
    pay: '$200',
    time: '32 days ago'
  }, 
  {
    user:'Meta',
    age: 34,
    pay: '$120',
    time: '6 days ago'
  }, 
  {
    user:'Amazon',
    age: 34,
    pay: '$150',
    time: '25 days ago'
  }, 
  {
    user:'Tate',
    age: 46,
    pay: '$160',
    time: '3 days ago'
  }, 
  {
    user:'Sanju',
    age: 34,
    pay: '$60',
    time: '30 days ago'
  }, 
  {
    user:'Chut',
    age: 34,
    pay: '$120',
    time: '13 days ago'
  }, 
  {
    user:'Chut',
    age: 34,
    pay: '$120',
    time: '3 days ago'
  }
];

  return (
    <div className="parent">
      {arr.map(function(element, idx){
        //return <h1><User name={element.user}/></h1>;

        return <div key={idx}>
          <Card company={element.user}
         pay={element.pay} time={element.time}/>
        </div>
      })}
      </div>
  )
}


export default App