import {useState, useEffect} from 'react'
import axios from 'axios'
import { useParams } from 'react-router'
function ProductDetailsPage() {

    const [product,setProduct] = useState(null)
    const [errorMessage,setErrorMessage] = useState(null)

    const {id} = useParams()

    const fetchProduct = async ()=>{
        try{
        const url = `/api/products/${id}`
        console.log(url)
        const foundProduct = await axios.get(url)
        
        console.log(foundProduct.data)

        setProduct(foundProduct.data)
        }
        catch(err){
            setErrorMessage(err)
            console.log(err)
        }
    }
    useEffect(()=>{
        fetchProduct()
    },[])

  return (
    <>
        <h1>ProductDetailsPage</h1>

        {product && (
            <>
                <h2>name: {product.name}</h2>
            </>
        )}
    </>
  )
}

export default ProductDetailsPage