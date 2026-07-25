import React from "react"
const Sum=React.memo(()=>{
    function CalculateSum(){
    function getSum(){
        let sum=0;
        for(let i=1;i<=1000;i++){
            sum+=i;
        }
        return sum;
    }
    let total=getSum();
    console.log("Sum render")
    return(
        <>
            <h2>This Is Sum Calculator Function</h2>
            <p>The total Sum is {total}</p>
        </>
    );
}
})


export default Sum;