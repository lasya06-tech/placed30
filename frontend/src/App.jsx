import Login from './components/Login';
import Product from './components/Product';
import Home from './components/Home';
import Register from './components/Register';
import { Routes,Route} from 'react-router-dom';

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/product" element={<Product />} />
      </Routes>
    </>
  )
}

export default App
