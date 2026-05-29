import {useState} from "react";

const Register=()=>{
    const[name,setName]=useState("");
    const [password, setPassword]=useState("");
    async function onHandleSubmit(){
        const res=await fetch("http://localhost:5000/register",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({name,password})
        })
        const data= await res.json();
        console.log(data);
        alert(`User registered successfully`)
    }
    return(
        <div>
            <h1>Register Page</h1>

            <input type="text" placeholder="Enter name" value={name} onChange={(e)=>setName(e.target.value)}></input>
            <input type="text" placeholder="Enter password" value={password} onChange={(e)=>setPassword(e.target.value)}></input>

            <button onClick={onHandleSubmit}>Register</button>
        </div>
    )
}

export default Register