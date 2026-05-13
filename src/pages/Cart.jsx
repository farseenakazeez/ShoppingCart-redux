import { useSelector } from "react-redux";
import { useTitle } from "../hooks/useTitle";
import CartCard from "../Components/CartCard.jsx";

 const Cart = () => {
  useTitle("Cart");
  const cartList = useSelector(state => state.cart.cartList);
  const total = useSelector(state => state.cart.total);
  
  return (
    <main>
      <section className="cart">
        <h1>Cart Items: {cartList.length} / ${total}</h1>
        { cartList.map((product) => (
          <CartCard key={product.id} product={product} />
        )) }        
      </section>
    </main>
  )
}
export default Cart;