import { useState } from "react"
import { useEffect } from "react"

function NavBar({productData,setProductData,apiData}){
    const[query,setQuery]=useState("")
    
    useEffect(()=>{
      
        const filteredArray=apiData.filter((item)=>{
                return item.title.toLowerCase().includes(query.toLowerCase())
        })

        setProductData(filteredArray)
    },[query])

    return(
       
    <nav className="bg-black flex text-amber-50 justify-between h-min fixed top-0 left-0 right-0 w-full">


         <h3 className="flex pl-4 justify-center items-center">
            LOGO
         </h3>


         <input
         onChange={(e)=>{
             
           setQuery(e.target.value)

         }}
          className="m-4 border p-2 rounded-4xl" type="text"  placeholder="search..." />

    </nav>

    )
}

export default NavBar