import Lecture1addtocart from "./lecture1addtocart";
import { Link } from "react-router-dom";
import './App.css'
const Lecture1Header = () => {
  return (
    <header>
      <div className="logo">MyShop</div>

      <nav>
          <ul>
              <li><Link to="/" >Home</Link></li>
              <li><a href="#">Products</a></li>
              <li><a href="#">About</a></li>
              <li><a href="#">Contact</a></li>
          </ul>
      </nav>
      <Lecture1addtocart />
    </header>

  )
};

export default Lecture1Header;
