import {FaShoppingCart} from 'react-icons/fa'
import './index.css'

const Header = ({restaurantName, cartCount}) => (
  <nav className="nav-container">
    <div className="nav-content">
      <h1 className="nav-heading">{restaurantName}</h1>
      <div className="cart-count-container">
        <p className="my-orders-text">My Orders</p>
        <div className="cart-icon-container">
          <FaShoppingCart className="cart-icon" />
          <span className="cart-count-badge">{cartCount}</span>
        </div>
      </div>
    </div>
  </nav>
)
export default Header
