import React, { useEffect, useState } from "react";
import "./navbar.css";
import { useNavigate, useSearchParams } from "react-router-dom";

export const Navbar = () => {

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [showDropdown, setShowDropdown] = useState(false);
  const [showLogOut, setShowLogOut] = useState(false);
  const [userName, setUserName] = useState(localStorage.getItem("userName"));
  const [userType, setUserType] = useState(localStorage.getItem("userType"));

  useEffect(() => {
    setUserName(localStorage.getItem("userName"));
    setUserType(localStorage.getItem("userType"));
    if(userName=== ""){
     localStorage.removeItem("userName");
     localStorage.removeItem("token");
     localStorage.removeItem("userType");
     localStorage.removeItem("userId"); 
    //  setCartItems([]);
    }
  }, [userName]);

  useEffect(() => {
    setUserName(localStorage.getItem("userName"));
    setUserType(localStorage.getItem("userType"));
  }, [searchParams.get("welcome")]);
  
  return (
    <>
      <nav className="navbar">
        <div className="menu-section">
          {/* <FaBars className="menu-icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)} /> */}
          {/* <img onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="menu-icon-img" src={menuicon} alt="menu" /> */}
          <img onClick={() => navigate("/home")} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKf4-d9BAMB0y66NYvNIJXy3ctlQnsI2rDlA&s" alt="Logo" className="menu-icon-img"/>
          <h1 style={{ 
            color: 'white',
            fontWeight: 'bold',
            fontSize: '2.3rem',
            padding: '10px',
            letterSpacing: '3px',
            fontFamily: "'Montserrat', sans-serif",
            marginBottom: '5px',
            position: 'relative',
          }}>Hospital Resource Optimization Platform</h1>
        </div>
        <div className="nav-items">
          {/* {userType === "user" && (
            <button className="cart-btn" onClick={() => setShowCart(!showCart)}>
              <img className="cart-icon" src={cartpng} alt="cart" />
              Cart ({cartItems.length})
            </button>
          )} */}
          {
            userName ? 
            <div className="logout-dropdown">
              <div className="user-name" onClick={() => setShowLogOut(!showLogOut)}>
                Welcome {userType === 'doctor' ? 'Dr.' : ""} {userName}
              </div>
              {showLogOut && (
                <div className="logout-options">
                  <p className="logout-text">Are you sure you want to sign out?</p>
                  <div className="logout-buttons">
                    <button className="logout-btn" onClick={() => {
                      setUserName("");
                      localStorage.removeItem("userName");
                      localStorage.removeItem("token");
                      localStorage.removeItem("userType");
                      localStorage.removeItem("userId");
                      navigate("/home");
                    }}>
                      Sign Out
                    </button>
                    <button className="cancel-btn" onClick={() => setShowLogOut(false)}>Cancel</button>
                  </div>
                </div>
              )}
            </div>        
          :       
            <div className="login-dropdown">
              <button className="nav-login-btn" onClick={() => setShowDropdown(!showDropdown)}>Login</button>
              {showDropdown && (
                <div className="dropdown-content">
                  <button className="dropdown-btn" onClick={() => window.location.href="/login?userType=user"}>User Login</button>
                  <button className="dropdown-btn" onClick={() => window.location.href="/login?userType=doctor"}>Doctor Login</button>
                </div>
              )}
            </div>
          }
        </div>
      </nav>

      {/* <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} handleCategoryChange={handleCategoryChange} /> */}
    
    </>
  );
};