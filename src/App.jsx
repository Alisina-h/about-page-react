import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'

import Navbar from './components/Navbar'
import ProductDetails from './pages/ProductDetails'
import Card from './pages/Card'
import About from './pages/About'

function App() {

  return (
    
    <div className='mx-6 w-max-[100%] '>
    <Navbar />

    <Routes>
      <Route path='/' element= {<Home />} />
      <Route path='/products' element= {<Products />} />
      <Route path='/card' element= {<Card />} />
            <Route path='/about' element= {<About />} />

      <Route path='/product/:id' element= {<ProductDetails />} />
    </Routes>
    </div>
  )
}

export default App
