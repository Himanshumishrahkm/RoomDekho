import { useContext, useState } from "react"
import App2 from "./App2"
import Login from "./component/Login"
import { AuthContext } from "./Context/AuthProvider"



const App = () => {

  const {ActiveUser} = useContext(AuthContext);
  
  

  

  

  
  return (
    
    <div>

        {console.log(ActiveUser)}
        {ActiveUser ? <App2/> : <Login />}

         
      
      
      

      
      
      
    </div>
  )
}

export default App
