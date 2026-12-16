import React from 'react'

export const Button = (props) => {
  return (
    <button 
    onClick={props.buttonClick}
     type={props.type || "button"}
     className={`ml-4 text-xl  border-2  text-shadow-purple-600 
     hover:text-shadow-lg hover:text-shadow-black-700 rounded-lg p-2 ${props.buttonStyle}`} >
      {props.title}
      </button>
  )
}
