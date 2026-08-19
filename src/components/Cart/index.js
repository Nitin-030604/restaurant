import Header from '../Header'
import CartContext from '../../context/CartContext'
import './index.css'

const Cart = () => (
  <CartContext.Consumer>
    {({
      cartList,
      removeAllCartItems,
      removeCartItem,
      incrementCartItemQuantity,
      decrementCartItemQuantity,
    }) => {
      const isCartEmpty = cartList.length === 0

      return (
        <div className="cart-page">
          <Header />
          {isCartEmpty ? (
            <div className="empty-cart-view">
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
                alt="empty cart"
                className="empty-cart-img"
              />
              <p className="empty-title">Your Cart Is Empty</p>
            </div>
          ) : (
            <div className="cart-content-container">
              <div className="cart-header">
                <h1>My Cart</h1>
                <button
                  type="button"
                  className="remove-all-btn"
                  onClick={removeAllCartItems}
                >
                  Remove All
                </button>
              </div>
              <ul className="cart-items-list">
                {cartList.map(item => (
                  <li key={item.dishId} className="cart-item">
                    <img
                      src={item.dishImage}
                      alt={item.dishName}
                      className="cart-dish-img"
                    />
                    <div className="cart-dish-details">
                      <p className="cart-dish-name">{item.dishName}</p>
                      <p className="cart-dish-price">
                        {item.dishCurrency}{' '}
                        {(item.dishPrice * item.quantity).toFixed(2)}
                      </p>
                      <div className="cart-qty-controller">
                        <button
                          type="button"
                          className="cart-qty-btn"
                          onClick={() => decrementCartItemQuantity(item.dishId)}
                        >
                          -
                        </button>
                        <span className="cart-qty">{item.quantity}</span>
                        <button
                          type="button"
                          className="cart-qty-btn"
                          onClick={() => incrementCartItemQuantity(item.dishId)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => removeCartItem(item.dishId)}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default Cart
