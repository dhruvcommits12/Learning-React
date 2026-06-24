
function App() {
 
  return (
   <div>
    <h1>Something like Linkedin!!</h1>
    <Post />
   </div>
  )
  
}

export default App

function Post(){      //defining another component 

  return (

  <div style = {{border:"1px solid black", borderRadius:5, margin:30, padding:10}}>

    <div>
      <b>Dhruv</b>
    </div>
    <div>
      I am proud to announce..
    </div>
  </div>
  )
  
}