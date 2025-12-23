import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './Login'
import Register from './Register'
import Forget from './Forget'
import Home from './Home'
import './App.css'
import Veg from './Veg'
import NonVeg from './NonVeg'
import Snacks from './Snacks'
import Cart from './Cart'
import { CartProvider } from './CartContext'
import Payment from './Payment'
import Layout from './Layout'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Login />,
  },
  {
    path: 'register',
    element: <Register />,
  },
  {
    path: 'forget',
    element: <Forget />,
  },
  {
    path: '/',
    element: <Layout></Layout>, 
    children: [
      { path: 'home', element: <Home></Home> },
      { path: 'veg', element: <Veg></Veg> },
      { path: 'nonVeg', element: <NonVeg></NonVeg> },
      { path: 'snacks', element: <Snacks></Snacks> },
      { path: 'cart', element: <Cart></Cart> },
      { path: 'payment', element: <Payment></Payment>},
    ],
  },
]);

const App = () => {
  return (
    <div>

      <CartProvider>
        <RouterProvider router={router}></RouterProvider>
        </CartProvider>
    </div>
  )
}

export default App