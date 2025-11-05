import React, {useState , useContext} from 'react'
import './Navbar.css';
import { Link } from 'react-router-dom';
import logo from '../Assets/logo.png';
import cart_icon from '../Assets/cart_icon.png';
import { ShopContext} from '../../Context/ShopContext';

const Navbar = () => {

        const [menu,setMenu] =useState("shop");
        const [sidebarOpen, setSidebarOpen] = useState(false);
        const {getTotalCartItems} = useContext(ShopContext);
  return (
    <div className='navbar'>
      <div className="nav-logo">
        {/* Hamburger for mobile on the far left */}
        <button
          className={`nav-hamburger ${sidebarOpen ? 'active' : ''}`}
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <img src={logo} alt="" />
        <p>SHOPHILIC</p>
        {/* Desktop login button placed near logo */}
        <Link to='/login' className="nav-logo-login"><button>Login</button></Link>
      </div>
      <ul className="nav-menu">
        <li onClick={()=>{setMenu("shop")}}><Link style={{textDecoration: 'none'}} to='/'>Shop</Link>{menu==="shop"?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("mens")}}><Link style={{textDecoration: 'none'}} to='/mens'>Men</Link>{menu==="mens"?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("womens")}}><Link style={{textDecoration: 'none'}} to='/womens'>Women</Link>{menu==="womens"?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("kids")}}><Link style={{textDecoration: 'none'}} to='/kids'>Kids</Link>{menu==="kids"?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("dashboard")}}><Link style={{textDecoration: 'none'}} to='/dashboard'>Dashboard</Link>{menu==="dashboard"?<hr/>:<></>}</li>
      </ul>
      <div className="nav-login-cart">
        <div className="nav-cart">
          <Link to='/cart'><img src={cart_icon} alt=""/></Link>
          <div className="nav-cart-count">{getTotalCartItems()}</div>
        </div>
      </div>

      {/* Sidebar for mobile */}
      <div className={`nav-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <ul onClick={() => setSidebarOpen(false)}>
          <li onClick={()=>{setMenu('shop')}}><Link to='/'>Shop</Link></li>
          <li onClick={()=>{setMenu('mens')}}><Link to='/mens'>Men</Link></li>
          <li onClick={()=>{setMenu('womens')}}><Link to='/womens'>Women</Link></li>
          <li onClick={()=>{setMenu('kids')}}><Link to='/kids'>Kids</Link></li>
          <li onClick={()=>{setMenu('dashboard')}}><Link to='/dashboard'>Dashboard</Link></li>
          <li><Link to='/login'><button>Login</button></Link></li>
          <li>
            <div className="nav-cart">
              <Link to='/cart'><img src={cart_icon} alt="Cart"/></Link>
              <div className="nav-cart-count">{getTotalCartItems()}</div>
            </div>
          </li>
        </ul>
      </div>
      {sidebarOpen && <div className="nav-overlay" onClick={() => setSidebarOpen(false)}></div>}
    </div>
  )
}

export default Navbar