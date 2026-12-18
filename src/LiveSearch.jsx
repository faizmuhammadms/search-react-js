import React, { useEffect, useState } from 'react'
import {TextField} from '@mui/material'
import axios from 'axios'



const LiveSearch = () => {

  const[search,setSearch]=useState('')
const[loading,setLoading]=useState(false)
const[users,setUser]=useState([])

useEffect(()=>{

  const timer =setTimeout(()=>{
    getUsers()
    
  },500)
return()=>{
  clearTimeout(timer)
}

},[search])


const getUsers=async()=>{
  try{
    setLoading(true)
let apiResponse = await axios.get(`https://dummyjson.com/users/search?q=${search}`)
if(apiResponse.status===200){
  setUser(apiResponse.data.users)
}
  }catch(error){
    console.log(error);
    alert('api calling failed')
    
  }finally{
    setLoading(false)
  }
}



  return (
    <div>
      <h1>live Search</h1>
      <TextField  label="search" variant="outlined"
      value={search} onChange={(e)=>setSearch(e.target.value)}
      />

{loading && <p>looaadinggg.....</p>}
{
  users.map((user)=>(
    <div key={user.id}>
      <h3>{user.firstName} {user.lastName}</h3>
      <p>{user.email}</p>
    </div>
  ))
}


    </div>
  )
}

export default LiveSearch