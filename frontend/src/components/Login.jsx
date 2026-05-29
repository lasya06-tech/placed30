import {useState} from "react"
const Login=()=>{
    const [name,setName]=useState("");
    const [password, setPassword]=useState("");

    async function handleSubmit(){
        try{
            const response= await fetch("http://localhost:5000/login",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({name,password})
            })
            const data=await response.json();
            console.log(data);
        }
        catch(error){
            console.error("Error logging in user:", error);
        }
    }
    return(
        <div>
            <h1>Login Page</h1>

            <input type="text" placeholder="Enter name" value={name} onChange={(e)=>setName(e.target.value)}></input>
            <input type="text" placeholder="Enter password" value={password} onChange={(e)=>setPassword(e.target.value)}></input>

            <button onClick={handleSubmit}>Login</button>
        </div>
    )
}

export default Login