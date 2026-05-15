import React, { useEffect, useState } from 'react'

function Cards() {
    const [data,setData]=useState([]);
    useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then(res=>res.json())
    .then(data=>setData(data))
    .catch(err=>console.log(err))
    
    },[])
  return (
    <div className='flex'>
        
     {data && data.map(par=>
        <div key={par.id} className='bg-white p-6 shadow-lg'>
        <h1 >{par.title}</h1>
        <p>{par.body}</p>
        </div>
        )}
    </div>
  )
}

export default Cards
