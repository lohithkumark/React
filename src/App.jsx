import Count from "./Components/Count";

function App(){

  const data = [
    {name:"Lohith",age:25 , location:"Bangalore"},
    {name:"Rahul",age:30 , location:"Hyderabad"},
    {name:"Suresh",age:28,location:"Chennai"},
    {name:"Vijay",age:35,location:"Mumbai"},
    {name:"Prakash",age:40,location:"Delhi"}
  ];

  return(
    <>
   <Count data={data}/>
    </>
  )
}

export default App;