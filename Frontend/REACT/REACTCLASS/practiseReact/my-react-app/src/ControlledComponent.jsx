// import { useState } from "react"

import { useState } from "react";

// const ControlledComponent = () => {
//     const [data , setData] = useState();
//     const handleSubmit = (e) => {
//         e.preventDefault ; 
//         alert("Your form is submited!")
//     }
//     return(
//         <>
//         <h1>This is controlled component </h1>
//         <form onSubmit={handleSubmit} >
//             <input
//             type="text"
//             value={data}
//             placeholder="Enter your name"
//             onChange={(e)=>setData(e.target.value)}
//             />
//             <button type="submit">Submit</button>
//         </form>
//         <h1>name: {data}</h1>
//         </>

//     )
// }

// export default ControlledComponent ; 

// when multipe input we have to take from from 

const ControlledComponent = () => {
    const [data , setData] = useState({
        name:"",
        email:"",
        age:""
    })
    const handleChange = (e) => {
        const {name , value}= e.target ; 

        setData({
            ...data ,
            [name]:value 
        })
    }
    const handleSumit = (e)=> {
        e.preventDefault;
        alert("Form is submitted!")
    }
    return(
        <>
        <form onSubmit={handleSumit}>
            <input
            type="text"
            name="name"
            value={data.name}
            placeholder="Enter name"
            onChange={handleChange}
            />
            <input
            type="email"
            name="email"
            value={data.email}
            placeholder="Enter email"
            onChange={handleChange}
            />
            
            <input
            type="number"
            name="age"
            value={data.age}
            placeholder="Enter age"
            onChange={handleChange}
            />
            <button type="submit">Submit</button>
        </form>
        <h1>name: {data.name}</h1>
        <h1>email: {data.email}</h1>
        <h1>age: {data.age}</h1>
        </>
    )

}
export default ControlledComponent ; 
