
import { BrowserRouter as Router, Routes, Route } from
  "react-router-dom"
import 'primeflex/primeflex.css' 
import Header from "./Components/header";
import Login from "./Components/user/login";
import Register from "./Components/user/register";
import Cart from "./Components/cart/cart";
import Products from "./Components/products/products";
import SingleItem from "./Components/products/singleItem";
import Manager from "./Components/manager/manager"
import Home from "./Components/home"
function App() {

  return (<>


    <Router> 
   <Header> </Header>
      <Routes>
         
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>} />
        <Route path='/register' element={<Register />} />
        <Route path='/products' element={<Products />} />
        <Route path="/products/:id" element={<SingleItem />} />
        <Route path='/cart' element={<Cart />} /> 
        <Route path='/manager' element={<Manager />} /> 

       
      </Routes>
      
    </Router>
  </>)
}

export default App;
