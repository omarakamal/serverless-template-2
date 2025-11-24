import {useEffect, useState} from 'react'
import axios from 'axios'
import { Link } from 'react-router'
function ProductsPage() {

    const [products, setProducts] = useState([])
    const [errorMessage, setErrorMessage] = useState([])


    const fetchProducts = async () =>{
        try{
            const fetchedProducts = await axios.get('/api/products')
            setProducts(fetchedProducts.data)
        }
        catch(err){
            console.log(err)
            setErrorMessage(err)
        }


    }

    useEffect(()=>{
        fetchProducts()
    },[])
  return (
    <>
        <h1>ProductsPage</h1>

        {products.map((oneProduct)=>(
            <div key={oneProduct.id}>
                <p>name: {oneProduct.name}</p>
                <Link to={`/products/${oneProduct.id}`}>See 1 product</Link>
            </div>
        ))}

    </>


  )
}

export default ProductsPage