import { useState } from "react"

const Snapsort = () => {
    const[count , setCount] = useState(0);
    const handleIncrease = () => {
        // setCount(count+1);  // count will Increase by 1 only after all 3 setCount
        // setCount(count+1);
        // setCount(count+1);
        setCount(prevcount => prevcount+1);  // here count will Increase by 3 
        setCount(prevcount => prevcount+1);
        setCount(prevcount => prevcount+1);

// prevCount represents the previous queued state value.
// prevCount + 1 calculates the next state.
    }
    return(
        <>
        <h1>State SnapSort</h1>
        <h1>count: {count}</h1>
        <button onClick={handleIncrease}>Increase</button>

        </>
    )
}
export default Snapsort ; 