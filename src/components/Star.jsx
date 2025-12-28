import React from 'react'

export default function Star(props) {
  return (
    <span
            className={`star ${props.star <= props.starCout ? "active" : ""}`}
            key={props.star}
            onClick={()=>{
                //console.log(handleClick);
                props.setStarCout(props.star);
            }}
          >
            {"\u2605"}
          </span>
  )
}
