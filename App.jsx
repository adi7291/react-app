import React from "react";
import ReactDOM from "react-dom/client";

import "./App.css";

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="logo-image">
          <img
            src="https://img.freepik.com/premium-vector/food-forum-logo-design-template_145155-4019.jpg"
            alt="logo-image"
          />
        </div>
        <div className="nav">
          <ul className="nav-list">
            <li>Home</li>
            <li>About </li>
            <li>Contact Us</li>
            <li>Cart</li>
          </ul>
        </div>
      </div>
    </header>
  );
};

const RestaurantCard = () => {
  return (
    <div className="restaurant-card">
      <div className="food-image">
        <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2025/7/27/b9e8a1e2-12c9-47ea-92a3-1010224c7612_34292.JPG" />
      </div>
      <div className="description">
        <h3>Restaurant Name</h3>
        <div className="rating-time">
          <span>Star Rating</span>
          <span>20-30 min</span>
        </div>
        <div className="location">
          <span>Location..</span>
        </div>
      </div>
    </div>
  );
};

const Body = () => {
  return (
    <main className="main">
      <div className="main-container">
        <div className="action-items">
          <input />
          <button>Search</button>
        </div>
        <div className="restaurant-container">
          <h2>Ramesh, what's on your mind?</h2>
          <div className="res-card">
            <RestaurantCard />
            <RestaurantCard />
            <RestaurantCard />
            <RestaurantCard />
            <RestaurantCard />
            <RestaurantCard />
            <RestaurantCard />
            <RestaurantCard />
            <RestaurantCard />
            <RestaurantCard />
            <RestaurantCard />
            <RestaurantCard />
            <RestaurantCard />
            <RestaurantCard />
          </div>
        </div>
        {/* <div className="food-in-mind">
          <h2>Top restaurant chains in Bangalore</h2>
          <Restaurant />
        </div>
        <div className="restaurant-chains">
          <h2>Restaurants with online food delivery in Bangalore</h2>
          <Restaurant />
        </div> */}
      </div>
    </main>
  );
};
const Footer = () => {
  return (
    <div className="footer">
      <div>@Copy Right 2026</div>
    </div>
  );
};
const App = () => {
  return (
    <div className="app">
      <Header />

      {/* <Body /> */}
      <Body />

      {/* <Footer /> */}
      <Footer />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
