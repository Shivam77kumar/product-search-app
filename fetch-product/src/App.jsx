import NavBar from "./components/NavBar"
import Product from "./components/product"
import { useState } from "react"
import { useEffect } from "react"

function App(){
  
  const[apiData,setApiData]=useState([])
  const[productData,setProductData]=useState([])

  useEffect(()=>{
     
    async function getData(){
      const res=await fetch("https://dummyjson.com/products")
      const data = await res.json()
        setProductData(data.products)
        setApiData(data.products)
    }
    getData()
   },[])


  return (
    <div>

      <NavBar productData={productData} setProductData={setProductData} apiData={apiData}/>
      <Product productData={productData} />
    </div>

  )
}

export default App