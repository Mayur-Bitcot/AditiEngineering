import React from 'react'


export default function child (props){
  return (
    <div>
      
      <p>hello friend my name is {props.name}</p>
      <p>I belong to {props.city}</p>
      <p>My favourate game is {props.game}</p>
    </div>
  )
}

