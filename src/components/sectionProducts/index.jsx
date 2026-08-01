import {Card} from '../utils/card'
import './style.css'
import fone_ouvido from'../../assets/fone-ouvido.webp'
import { useEffect, useState } from 'react'
import axios from 'axios'


export const SectionProducts = () => {

    const [products, setProducts] = useState([])
    
      useEffect(() => {
        axios.get("https://fakestoreapi.com/products")
          .then(res => {
              setProducts(res.data)
          })
          .catch()
      }, [])

    return(
        <section className='section-products'>
            <h2>Nossos <span>Produtos</span></h2>

            <div className='container-products'>

                {products.map((product) => (
                <Card 
                    image={product.image} 
                    descImage={product.title}
                    title={product.title}
                    price={product.price}
                    key={product.id}
                />
            ))}

            </div>

        </section>
    )
}