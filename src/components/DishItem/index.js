import {Component} from 'react'
import CartContext from '../../context/CartContext'

import './index.css'

class DishItem extends Component {
  state = {quantity: 0}

  onIncrement = () => {
    this.setState(prev => ({quantity: prev.quantity + 1}))
  }

  onDecrement = () => {
    this.setState(prev => ({
      quantity: prev.quantity > 0 ? prev.quantity - 1 : 0,
    }))
  }

  render() {
    const {quantity} = this.state
    const {dishDetails} = this.props
    const {
      dishName,
      dishPrice,
      dishCurrency,
      dishDescription,
      dishCalories,
      dishImage,
      dishAvailability,
      addonCat,
    } = dishDetails

    return (
      <CartContext.Consumer>
        {({addCartItem}) => {
          const onClickAddToCart = () => {
            addCartItem({...dishDetails, quantity})
          }

          return (
            <li className="dish-item">
              <div className="dish-details-container">
                <h1 className="dish-title">{dishName}</h1>
                <p className="dish-price">
                  {dishCurrency} {dishPrice}
                </p>
                <p className="dish-description">{dishDescription}</p>

                {dishAvailability ? (
                  <div className="controller-container">
                    <div className="quantity-controller">
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={this.onDecrement}
                      >
                        -
                      </button>
                      <p className="quantity">{quantity}</p>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={this.onIncrement}
                      >
                        +
                      </button>
                    </div>

                    {quantity > 0 && (
                      <button
                        type="button"
                        className="add-to-cart-btn"
                        onClick={onClickAddToCart}
                      >
                        ADD TO CART
                      </button>
                    )}
                  </div>
                ) : (
                  <p className="not-available-text">Not available</p>
                )}

                {addonCat && addonCat.length > 0 && (
                  <p className="customizations-text">
                    Customizations available
                  </p>
                )}
              </div>
              <p className="calories-text">{dishCalories} calories</p>
              <img src={dishImage} alt={dishName} className="dish-image" />
            </li>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default DishItem
