import { useState } from "react";

function App(){
    let [count,setCount]=useState(0);
    function IncrementCounter(){
        setCount(count+1);

    }
    console.log("Count Render");



    return(
        <>
        <h2>This is a counter App</h2>
        <p>Counter:{count}</p>
        <button onClick={IncrementCounter}>Increment</button>
        </>
    );
}

export default App;