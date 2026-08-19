import {Component} from 'react'
import Header from './components/Header'
import DishITem from './components/DishItem'

import './App.css'

class App extends Component {
  state = {
    isLoading: true,
    restaurantName: '',
    menuCategories: [],
    activeCategoryId: '',
    cartQuantities: {},
  }

  componentDidMount() {
    this.getRestaurantsData()
  }

  getRestaurantsData = async () => {
    const response = await fetch(
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
    )
    if (response.ok === true) {
      const fetchedData = await response.json()
      console.log(fetchedData)
      const restaurant = fetchedData[0]
      const categoriesList = restaurant.table_menu_list.map(category => ({
        menuCategory: category.menu_category,
        menuCategoryId: category.menu_category_id,
        menuCategoryImage: category.menu_category_image,
        nextUrl: category.nexturl,
        categoryDishes: category.category_dishes.map(dish => ({
          dishAvailability: dish.dish_Availability,
          dishType: dish.dish_Type,
          dishCalories: dish.dish_calories,
          dishCurrency: dish.dish_currency,
          dishDescription: dish.dish_description,
          dishId: dish.dish_id,
          dishName: dish.dish_name,
          dishImage: dish.dish_image,
          dishPrice: dish.dish_price,
          addonCat: dish.addonCat,
          nexturl: dish.nexturl,
        })),
      }))
      console.log(categoriesList)
      this.setState({
        restaurantName: restaurant.restaurant_name,
        menuCategories: categoriesList,
        activeCategoryId: categoriesList[0]?.menuCategoryId || '',
        isLoading: false,
      })
    }
  }

  onSelectCategory = id => {
    this.setState({activeCategoryId: id})
  }

  onIncrementQuantity = dishId => {
    this.setState(prevState => ({
      cartQuantities: {
        ...prevState.cartQuantities,
        [dishId]: (prevState.cartQuantities[dishId] || 0) + 1,
      },
    }))
  }

  onDecrementQuantity = dishId => {
    this.setState(prevState => {
      const currentQty = prevState.cartQuantities[dishId] || 0
      if (currentQty <= 0) return null

      return {
        cartQuantities: {
          ...prevState.cartQuantities,
          [dishId]: currentQty - 1,
        },
      }
    })
  }

  render() {
    const {restaurantName, isLoading, menuCategories} = this.state
    const {activeCategoryId, cartQuantities} = this.state

    if (isLoading) {
      return <div className="loader">Loading...</div>
    }

    const totalCartCount = Object.values(cartQuantities).reduce(
      (acc, qty) => acc + qty,
      0,
    )

    const activeCategory = menuCategories.find(
      category => category.menuCategoryId === activeCategoryId,
    )

    return (
      <div className="app-container">
        <Header restaurantName={restaurantName} cartCount={totalCartCount} />
        <nav className="categories-navbar">
          <ul className="categories-list">
            {menuCategories.map(eachCategory => (
              <li className="category-tab" key={eachCategory.menuCategoryId}>
                <button
                  type="button"
                  className={`category-btn ${
                    eachCategory.menuCategoryId === activeCategoryId
                      ? 'active'
                      : ''
                  }`}
                  onClick={() =>
                    this.onSelectCategory(eachCategory.menuCategoryId)
                  }
                >
                  {eachCategory.menuCategory}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="dishes-list">
          {activeCategory?.categoryDishes.map(dish => (
            <DishITem
              key={dish.dishId}
              dishDetails={dish}
              cartQuantities={cartQuantities}
              onIncrement={this.onIncrementQuantity}
              onDecrement={this.onDecrementQuantity}
            />
          ))}
        </ul>
      </div>
    )
  }
}

export default App
