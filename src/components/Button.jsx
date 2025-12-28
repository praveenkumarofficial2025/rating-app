import { useEffect, useState } from "react";

const Button = ({setLoggedIn,loggedIn}) => {

    const user = {
        name:"Pravee",city:'Bangalore'};

    const ints=[1,2,3,4,5];
    const [int1, ...restInt] =ints ;

    const{name} = user;






useEffect(() => {

  
}, []);

    

    return (<button onClick={()=>{

         setNotes((prevnotes=>[...prevnotes,"New Note"]))

        
  
    console.log(notes);

    }}>{loggedIn?"Logout":"Login"}</button>  );
}
 
export default Button;