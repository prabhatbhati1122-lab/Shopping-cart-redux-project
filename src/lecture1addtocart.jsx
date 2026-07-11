import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Lecture1addtocart = () => {
  const cartselector = useSelector((state) => state.cart.items);

  return (
    <div className="cart">
      <Link to="/cart">
        <img
          src="https://img.icons8.com/material-outlined/24/ffffff/shopping-cart.png"
          className="cart-icon"
          alt="img"
        />
        <span className="cart-count">
          {cartselector.length ? cartselector.length : 0}
        </span>
      </Link>
    </div>
  );
};

export default Lecture1addtocart;
