import {useState} from "react"
const Product=()=>{

    const [id,setId]=useState("");
    const [name,setName]=useState("");
    const [price,setPrice]=useState("");
    const [category,setCategory]=useState("");
    const [stock,setStock]=useState("");
    async function handleOnSubmit(){
        try{
            const response= await fetch("http://localhost5000/",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json",
                },
                body:JSON.stringify({id,name,price,category,stock})
            })
            const data=await response.json();
            console.log(data);
            
        }
        catch(error){
          console.error("Error submitting product:", error);
        }
    }
    return(
        <div>
            <h1>Product Management System</h1>

            <input type="text" placeholder="Enter id" value={id} onChange={(e)=>setId(e.target.value)}>ID</input>
            <input type="text" placeholder="Enter name" value={name} onChange={(e)=>setName(e.target.value)}>NAME</input>
            <input type="text" placeholder="Enter price" value={price} onChange={(e)=>setPrice(e.target.value)}>PRICE</input>
            <input type="text" placeholder="Enter category"  value={category} onChange={(e)=>setCategory(e.target.value)}>CATEGORY</input>
            <input type="text" placeholder="Enter stock"  value={stock} onChange={(e)=>setStock(e.target.value)}>STOCK</input>

            <button onClick={handleOnSubmit}>Submit</button>
        </div>
    )
}

export default Product