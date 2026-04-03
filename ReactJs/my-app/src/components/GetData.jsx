import { useState,useEffect } from "react"


const GetData = () => {
  const [data,setData] =  useState([])

useEffect(()=>{
const fetchApi = async() =>{
  try{
   const response =await fetch('https://fakestoreapi.com/products?limit=10')

  const jsonData =await response.json()

  console.log("response APi",jsonData)

  setData(jsonData)
  }
  catch(err){
    console.log(err)
  }
}
  fetchApi()

  console.log("datadatadata",data)
},[])



    
  return (
    <div>
        <h1>how to fetch data from api using fetch method</h1>
  
    </div>
  )
}

export default GetData