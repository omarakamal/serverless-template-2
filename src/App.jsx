import { Routes, Route } from "react-router"
import ProductsPage from "./pages/ProductsPage"
import ProductDetailsPage from "./pages/ProductDetailsPage"
function App() {

  return (
    <>
     <Routes>
      <Route path='/products' element={<ProductsPage/>} />
      <Route path='/products/:id' element={<ProductDetailsPage/>} />

     </Routes>
    </>
  )
}

export default App
