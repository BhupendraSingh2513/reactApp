import React, { useState } from "react";

function StringState(){
    const[name,setName]=useState("Uma")
    const[count,setCount]=useState(0)
    return(
        <>
        <h1>Name {name}</h1>
        <button onClick={()=>setName("Kanak")}>Change Name 1</button>
        <button onClick={()=>setName("Ram")}>Change Name 2</button>
        <button onClick={()=>setName("Uma")}>Reset</button>

        <h1>Counter:{count}</h1>
        <button onClick={()=>setCount(count+1)}>+</button>
        <button onClick={()=>setCount(0)}>0</button>
        <button onClick={()=>setCount(count-1)}>-</button>
    
        </>
    )
}
export default StringState;