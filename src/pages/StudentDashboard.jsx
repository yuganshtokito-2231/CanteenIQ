
import { useState } from 'react'
import {
  Search,
  ShoppingCart,
  Clock,
  Plus,
  Utensils,
  User,
  Sparkles
} from 'lucide-react'

const foodItems = [
  {
    id: 1,
    name: 'Veg Sandwich',
    category: 'Breakfast',
    price: 50,
    time: 10,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500'
  },
  {
    id: 2,
    name: 'Masala Dosa',
    category: 'Breakfast',
    price: 70,
    time: 15,
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500'
  },
  {
    id: 3,
    name: 'Veg Thali',
    category: 'Lunch',
    price: 100,
    time: 20,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500'
  },
  {
    id: 4,
    name: 'Paneer Roll',
    category: 'Snacks',
    price: 60,
    time: 12,
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500'
  },
  {
    id: 5,
    name: 'Cold Coffee',
    category: 'Drinks',
    price: 45,
    time: 5,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500'
  },
  {
    id: 6,
    name: 'French Fries',
    category: 'Snacks',
    price: 60,
    time: 10,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500'
  }
]

function StudentDashboard() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState([])

  const categories = ['All', 'Breakfast', 'Lunch', 'Snacks', 'Drinks']

  const filteredFood = foodItems.filter((food) => {
    const matchesCategory =
      category === 'All' || food.category === category

    const matchesSearch =
      food.name.toLowerCase().includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  const addToCart = (food) => {
    setCart((previousCart) => {
      const existing = previousCart.find(item => item.id === food.id)

      if (existing) {
        return previousCart.map(item =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...previousCart, { ...food, quantity: 1 }]
    })
  }

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  return (
    <div className="min-h-screen bg-[#fafaf9]">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between bg-white px-6 py-5 shadow-sm">

        <h1 className="text-2xl font-extrabold">
          Canteen<span className="text-orange-500">IQ</span>
        </h1>

        <div className="flex items-center gap-5">

          <div className="relative">
            <ShoppingCart size={25} className="text-gray-700" />
            <span className="absolute -right-3 -top-3 rounded-full bg-orange-500 px-2 text-xs text-white">
              {cartCount}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <User className="text-orange-500" />
            <span className="font-semibold">Student</span>
          </div>

        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 py-10">

        {/* WELCOME */}
        <section className="rounded-3xl bg-[#17201c] p-8 text-white md:p-12">

          <div className="flex items-center gap-2 text-orange-400">
            <Sparkles size={20} />
            Smart Campus Dining
          </div>

          <h2 className="mt-5 text-3xl font-extrabold md:text-5xl">
            Good food, great day!
          </h2>

          <p className="mt-4 text-gray-300">
            Order your favourite food without standing in queues.
          </p>

          <p className="mt-5 inline-block rounded-xl bg-orange-500 px-4 py-2 font-semibold">
            Welcome to CanteenIQ
          </p>

        </section>

        {/* MENU HEADING */}
        <section className="mt-12">

          <div className="flex flex-wrap items-center justify-between gap-4">

            <div>
              <h2 className="text-3xl font-extrabold text-gray-900">
                Explore Menu
              </h2>
              <p className="mt-2 text-gray-500">
                Find something delicious today.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-sm">
              <ShoppingCart className="text-orange-500" size={20} />
              <span className="font-semibold">
                {cartCount} items · ₹{cartTotal}
              </span>
            </div>

          </div>

          {/* SEARCH */}
          <div className="mt-7 flex items-center gap-3 rounded-xl border bg-white px-4 py-3">
            <Search className="text-gray-400" />
            <input
              type="text"
              placeholder="Search your favourite food..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full outline-none"
            />
          </div>

          {/* CATEGORIES */}
          <div className="mt-6 flex flex-wrap gap-3">

            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-full px-5 py-2.5 font-semibold transition ${
                  category === item
                    ? 'bg-orange-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-orange-50'
                }`}
              >
                {item}
              </button>
            ))}

          </div>

          {/* FOOD CARDS */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {filteredFood.map((food) => (
              <div
                key={food.id}
                className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >

                <img
                  src={food.image}
                  alt={food.name}
                  className="h-48 w-full object-cover"
                />

                <div className="p-5">

                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold">
                      {food.name}
                    </h3>
                    <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-600">
                      {food.category}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between">

                    <span className="text-2xl font-extrabold text-orange-500">
                      ₹{food.price}
                    </span>

                    <span className="flex items-center gap-1 text-sm text-gray-500">
                      <Clock size={16} />
                      {food.time} min
                    </span>

                  </div>

                  <button
                    onClick={() => addToCart(food)}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-3 font-bold text-white transition hover:bg-orange-600"
                  >
                    <Plus size={18} />
                    Add to Cart
                  </button>

                </div>
              </div>
            ))}

          </div>

          {filteredFood.length === 0 && (
            <p className="mt-10 text-center text-gray-500">
              No food items found. Try another search.
            </p>
          )}

        </section>

        {/* CART SUMMARY */}
        <section className="mt-12 rounded-2xl border border-orange-100 bg-orange-50 p-6">

          <div className="flex flex-wrap items-center justify-between gap-4">

            <div>
              <h3 className="text-xl font-bold">
                Your Cart
              </h3>
              <p className="mt-1 text-sm text-gray-600">
                {cartCount} items added
              </p>
            </div>

            <div className="text-2xl font-extrabold text-orange-600">
              Total: ₹{cartTotal}
            </div>

          </div>

          {cart.length > 0 ? (
            <div className="mt-4 space-y-2">
              {cart.map(item => (
                <div
                  key={item.id}
                  className="flex justify-between rounded-xl bg-white p-3"
                >
                  <span>{item.name} × {item.quantity}</span>
                  <span className="font-bold">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-gray-500">
              Your cart is empty. Add something delicious!
            </p>
          )}

        </section>

      </main>

      <footer className="bg-[#17201c] p-6 text-center text-sm text-gray-400">
        © 2026 CanteenIQ – Smart Campus Dining
      </footer>

    </div>
  )
}

export default StudentDashboard
