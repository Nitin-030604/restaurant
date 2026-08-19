import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FaShoppingCart} from 'react-icons/fa'

import CartContext from '../../context/CartContext'

import './index.css'

const Header = props => {
  const {restaurantName} = props
  const onClickLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <CartContext.Consumer>
      {({cartList}) => {
        const {cartCount} = cartList.length
        return (
          <nav className="nav-container">
            <div className="nav-content">
              <Link to="/" className="link-item">
                <h1 className="nav-heading">{restaurantName}</h1>
              </Link>
              <div className="cart-count-container">
                <p className="my-orders-text">My Orders</p>
                <Link to="/cart" className="cart-icon-container">
                  <button
                    type="button"
                    className="cart-icon-btn"
                    data-testid="cart"
                  >
                    <FaShoppingCart className="cart-icon" />
                    <p className="cart-count-badge">{cartCount}</p>
                  </button>
                </Link>
                <button
                  type="button"
                  className="logout-btn"
                  onClick={onClickLogout}
                >
                  Logout
                </button>
              </div>
            </div>
          </nav>
        )
      }}
    </CartContext.Consumer>
  )
}
export default withRouter(Header)
