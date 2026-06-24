
function App() {

   const posts = [{
      name:"Ethan",
      content:"Working on a movie rn"},
      {
        name:"Dhruv",
        content:"I got hired in google"
      },
      {
        name:"Aarnav",
        content:"I got promoted in Intel"
      }

   ]
 
  return (
   <div>
    <h1>Something like Linkedin!!</h1>
    {posts.map(p => <Post name ={p.name} content = {p.content}/>)}

   </div>
  )
  
}

export default App

function Post(props){      //defining another component 

  return (

  <div style = {{border:"1px solid black", borderRadius:5, margin:30, padding:10}}>

    <div>
      <b>{props.name}</b>
    </div>
    <div>
      {props.content}
    </div>
  </div>
  )
  
}