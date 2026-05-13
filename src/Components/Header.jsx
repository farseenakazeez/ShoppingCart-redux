import { Link, NavLink } from "react-router-dom"; 
import Logo from "/assets/images/logo/logo.jfif"
import "./Header.css";
import { useSelector } from "react-redux";

export const Header = () => {

  const cartList = useSelector(state => state.cart.cartList);

  return (
    <header>
      <Link to="/" className="logo">
        <img src={Logo} alt="Shopmate Logo" />
      
        <span>REDUX  PERFUME CART</span>
      </Link>
      <nav className="navigation">
        <NavLink to="/" className="link" >Home</NavLink>
        <NavLink to="/cart" className="link">Cart</NavLink>
      </nav>
      <Link to="/cart" className="items">
        <span>Cart: {cartList.length}</span>
      </Link>
    </header>
  )
}
