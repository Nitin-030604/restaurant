import {Component} from 'react'
import Header from '../Header'
import DishItem from '../DishItem'
import './index.css'

class Home extends Component {
  state = {
    isLoading: true,
    restaurantName: '',
    menuCategories: [],
    activeCategoryId: '',
  }

  componentDidMount() {
    this.fetchRestaurantData()
  }

  fetchRestaurantData = async () => {
    const response = await fetch(
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
    )
    const data = await response.json()

    if (response.ok && data.length > 0) {
      const restaurant = data[0]
      const categories = restaurant.table_menu_list.map(category => ({
        menuCategory: category.menu_category,
        menuCategoryId: category.menu_category_id,
        categoryDishes: category.category_dishes.map(dish => ({
          dishId: dish.dish_id,
          dishName: dish.dish_name,
          dishPrice: dish.dish_price,
          dishCurrency: dish.dish_currency,
          dishDescription: dish.dish_description,
          dishCalories: dish.dish_calories,
          dishImage: dish.dish_image,
          dishAvailability: dish.dish_Availability,
          dishType: dish.dish_Type,
          addonCat: dish.addonCat || dish.addoncat,
        })),
      }))

      this.setState({
        restaurantName: restaurant.restaurant_name,
        menuCategories: categories,
        activeCategoryId: categories[0]?.menuCategoryId || '',
        isLoading: false,
      })
    }
  }

  onSelectCategory = id => {
    this.setState({activeCategoryId: id})
  }

  render() {
    const {isLoading, restaurantName} = this.state
    const {menuCategories, activeCategoryId} = this.state

    if (isLoading) {
      return <div className="loader">Loading...</div>
    }

    const activeCategory = menuCategories.find(
      cat => cat.menuCategoryId === activeCategoryId,
    )

    return (
      <div className="home-container">
        <Header restaurantName={restaurantName} />

        <nav className="categories-nav">
          <ul className="categories-list">
            {menuCategories.map(category => (
              <li key={category.menuCategoryId} className="category-tab">
                <button
                  type="button"
                  className={`category-btn ${
                    category.menuCategoryId === activeCategoryId ? 'active' : ''
                  }`}
                  onClick={() => this.onSelectCategory(category.menuCategoryId)}
                >
                  {category.menuCategory}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Dishes List */}
        <ul className="dishes-list">
          {activeCategory?.categoryDishes.map(dish => (
            <DishItem key={dish.dishId} dishDetails={dish} />
          ))}
        </ul>
      </div>
    )
  }
}

export default Home
