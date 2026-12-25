//import Counter from "./componets/Counter"
import Product from "./componets/Product";
import {router} from "./router/router"
import {RouterProvider} from "react-router"

function App() {
 

  return (
    <>
     {< RouterProvider router ={router}/>}
      
    </>
  )
}

export default App
