import React, {useState} from "react";
import {Link} from "react-router-dom";
import axios from "axios";

const Menu = () => {
  const[selectedMenu, setSelectedMenu] = useState(0);
  const[isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleMenuClick = (index) =>{
    setSelectedMenu(index);
  };

  const handleProfileClick = (index)=>{
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:3002/logout", {}, { withCredentials: true });
      window.location.href = "http://localhost:3000/login";
    } catch(err) {
      console.error("Logout failed", err);
    }
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "50px" }} />
      <div className="menus">
        <ul>
          <li>
            <Link style={{textDecoration : "none"}} to="/" onClick={()=>handleMenuClick(0)}>
               <p className={selectedMenu===0?activeMenuClass : menuClass}>Dashboard</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration : "none"}} to="/orders" onClick={()=>handleMenuClick(1)}>
               <p className={selectedMenu===1?activeMenuClass : menuClass}>Orders</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration : "none"}} to="/holdings" onClick={()=>handleMenuClick(2)}>
               <p className={selectedMenu===2?activeMenuClass : menuClass}>Holdings</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration : "none"}} to="/positions" onClick={()=>handleMenuClick(3)}>
               <p className={selectedMenu===3?activeMenuClass : menuClass}>Positions</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration : "none"}} to="/funds" onClick={()=>handleMenuClick(4)}>
               <p className={selectedMenu===4?activeMenuClass : menuClass}>Funds</p>
            </Link>
          </li>
          <li>
            <Link style={{textDecoration : "none"}} to="/apps" onClick={()=>handleMenuClick(5)}>
               <p className={selectedMenu===5?activeMenuClass : menuClass}>Apps</p>
            </Link>
          </li>
        </ul>
        <hr />
        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">ZU</div>
          <p className="username">USERID</p>
        </div>
      </div>
      {isProfileDropdownOpen && (
        <div className="profile-dropdown" style={{ zIndex: 100, position: 'absolute', right: '20px', top: '70px', background: 'white', border: '1px solid #ccc', borderRadius: '4px', padding: '10px', display: 'flex', flexDirection: 'column' }}>
          <button style={{ border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left', fontWeight: 'bold' }} onClick={handleLogout}>Logout</button>
        </div>
      )}
    </div>
  );
};

export default Menu;
