import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"
const CountPractice=()=>{

  //userstate() => state lai manage ra change garxa
  const [count, setCount] = useState(0)

  //useeffect
  useEffect(()=>{
    console.log("Button  Clicked")
    console.log("satae change")
  },[])
  return(
    <>
    <Link to={'/index'}>Go to Index</Link>
    <h1 className= "text-2xl bg-pink-700">hello react develpoers</h1>
    <h2>develpoers</h2>
    <div className= "flex justify-center mt-8">
    <button onClick={()=>setCount(count+1)} className="px-3 py-3 rounded-2xl bg-amber-800">Increased</button>
    <h1 className="text-2xl px-2 ">{count}</h1>
    <button onClick={()=>setCount(count-1)} className="px-3 py-3 rounded-2xl bg-amber-700" >Decreased</button>
    </div>

    <div>
       <Link to={'/about'}>Go to about page</Link>
     
    </div>
    
    </>
    
  )
}

export default CountPractice