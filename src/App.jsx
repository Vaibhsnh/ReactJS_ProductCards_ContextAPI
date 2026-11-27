import React from 'react'
import Navbar from './Components/Navbar'
import ProductCards from './Components/ProductCards'
import Cart from './Components/Cart'

const App = () => {
  return (
    <div>
    <Navbar />

    <div>
      <ProductCards/>
    </div>

    <div>
      <Cart />
    </div>
    </div>
  )
}

export default App
