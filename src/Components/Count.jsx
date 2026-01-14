function Count({data}){
  return(
    <>
   {data.map((data)=>{
    return(
      <div>
        <h1>{data.name}</h1>
        <h2>{data.age}</h2>
        <h3>{data.location}</h3>
      </div>
    )
   })}
    </>
  )
}


   

export default Count;