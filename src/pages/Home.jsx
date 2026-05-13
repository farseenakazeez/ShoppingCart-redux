
import ProductCard from '../Components/ProductCard.jsx';
import { useTitle } from '../hooks/useTitle.js';

function Home() {
    useTitle("Home");
    const Products = [
        
             {"id": 1, "name": "OG Beauty Luxury", "price": 49, "image": "/assets/images/p1.jfif"},
    {"id": 2, "name": "Skinn Celestee Perfume", "price": 67, "image": "/assets/images/p2.jpg"},
    {"id": 3, "name": "Renee Eau De Perfume Bloom 500ml", "price": 59, "image": "/assets/images/p3.jpg"},
    {"id": 4, "name": "Bella Vita", "price": 39, "image": "/assets/images/p4.jfif"},
    {"id": 5, "name": "Bombsheed Eau de Perfume", "price": 89, "image": "/assets/images/p5.jfif"},
    {"id": 6, "name": "Cartlon London defy EDP Perfume", "price": 99, "image": "/assets/images/p6.jpg"},
    {"id": 7, "name": "Cartlon London Women Gold EDition Desire", "price": 109, "image": "/assets/images/p7.jfif"},
    {"id": 8, "name": "Renee Eau De Perfume", "price": 59, "image": "/assets/images/p8.jfif"},
    {"id": 9, "name": "Alamy Luxury Perfume", "price": 79, "image": "/assets/images/p9.jfif"}
    
    
        
    ]
  return (
    <div className='products'>
        {Products.map((product)=> (
            <ProductCard key={product.id}
            product={product}/>
        ))}
      
    </div>
  )
}

export default Home;
