import logo from './logo.svg';
import './App.css';
import Nav from './component/Nav';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Footer from './component/Footer';
import SignUp from './component/SignUp';
import PrivateComponent from './component/PrivateComponent';
import Login from './component/Login';
import AddProduct from './component/AddProducts';
import ProductList from './component/ProductsList'; 
import UpdateProduct from './component/UpdateProduct';
function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Nav/>
      <Routes>
        <Route element={<PrivateComponent/>}>
       <Route path="/" element={<ProductList/>}></Route>
       <Route path="/add" element={<AddProduct/>}></Route>
       <Route path="/update/:id" element={<UpdateProduct/>}></Route>
       <Route path="/profile" element={<h1>Profile</h1>}></Route>
       <Route path="/logout" element={<h1>Logout</h1>}></Route>
       </Route>
       <Route path="/SignUp" element={<SignUp />} />
       <Route path="/Login" element={<Login/>}></Route>
      </Routes>
      </BrowserRouter>
      <Footer></Footer>
    </div>
  );
}

export default App;
