
function App() {
 
  return (
   <div>
    <h1>Something like Linkedin!!</h1>
    <Post name="Ethan" content="Working on a movie rn"/>
    <Post name="Dhruv" content="I got hired in google"/>
    <Post name="James" content="I finally became a grandmaster on CF"/>
    <Post name="Shreya" content="I moved to Bangalore" />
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