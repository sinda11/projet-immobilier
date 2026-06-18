import { useState } from 'react'
import './calculatrice.css'
import Navbar from './Navbar/navbar'
export default ()=> {
    //declaration use state
    const [value,setvalue]=useState("")
    const [result,setresult]=useState(0)
    const handlechange=(event)=>{
        console.log(event,"EVENT");
        setvalue(event.target.value)
    }
     console.log(value,"value");

    const calculer=(op)=>{
        switch (op) {
            case "+":
                setresult(result+Number(value))
                break;
            case "-":
                setresult(result-Number(value))
                break;
            case "*":
                setresult(result*Number(value))
                break;
            case "/":
                setresult(result/Number(value))
                break;
        
            default:
                break;
        }
    }
    const reset=()=>{
        setvalue("")
        setresult(0)
    }
    console.log(result,"result");
    return (
        <> 
        <Navbar/>
     <h1>Calculatrice</h1>   
<div className="container">
    <div className="calculatrice">
        <span>{result}</span>
        <input type="number"  onChange={handlechange} />

<div className="ops">
    <button onClick={()=>calculer("+")}>+</button>
    <button onClick={()=>calculer("-")}>-</button>
    <button onClick={()=>calculer("*")}>*</button>
    <button onClick={()=>calculer("/")}>/</button>
</div>

<button type="button" class="btn btn-danger" onClick={reset}>Reset</button>


    </div>
    

</div>

        </>
    )
}