import './index.css'

const DishItem = ({dishDetails, cartQuantities, onIncrement, onDecrement}) => {
  const {
    dishId,
    dishName,
    dishPrice,
    dishCurrency,
    dishDescription,
    dishCalories,
    dishImage,
    dishAvailability,
    dishType,
    addonCat,
  } = dishDetails

  const quantity = cartQuantities[dishId] || 0
  const isVeg = dishType === 2

  return (
    <li className="dish-item">
      <div className={`veg-border ${isVeg ? 'veg' : 'non-veg'}`}>
        <div className={`veg-circle ${isVeg ? 'veg-fill' : 'non-veg-fill'}`} />
      </div>

      <div className="dish-info">
        <h2 className="dish-title">{dishName}</h2>
        <p className="dish-price">
          {dishCurrency} {dishPrice}
        </p>
        <p className="dish-description">{dishDescription}</p>

        {dishAvailability ? (
          <div className="quantity-controller">
            <button
              type="button"
              className="qty-btn"
              onClick={() => onDecrement(dishId)}
            >
              -
            </button>
            <span className="quantity">{quantity}</span>
            <button
              type="button"
              className="qty-btn"
              onClick={() => onIncrement(dishId)}
            >
              +
            </button>
          </div>
        ) : (
          <p className="not-available-text">Not available</p>
        )}

        {addonCat && addonCat.length > 0 && (
          <p className="customizations-text">Customizations available</p>
        )}
      </div>

      <div className="dish-calories-container">
        <p className="calories-text">{dishCalories} calories</p>
      </div>

      <img src={dishImage} alt={dishName} className="dish-image" />
    </li>
  )
}

export default DishItem
