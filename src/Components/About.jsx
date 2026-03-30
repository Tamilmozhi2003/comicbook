import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import  image5 from "../assets/images/img4.jpg";
import  image7 from "../assets/images/img6.jpg";
function About() {
  
  return (
    
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
         style={{background: "linear-gradient(45deg, #5c1363ff, #8da2d2ff)"}}
      
      
      >
        <div className="container-fluid">
          {/* Brand Logo + Text */}
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: "45px", height: "45px", borderRadius: "8px" }}
            />
COMIC

           
          </Link>
      
          {/* Toggler */}
          <button
            className="navbar-toggler bg-white mx-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
      
          {/* Menu Items */}
           <div className="collapse navbar-collapse justify-content-center" id="mainNavbar">
                      <ul className="navbar-nav align-items-lg-center">
                        <li className="nav-item mx-2">
                          <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
                        </li>
                     <li className="nav-item mx-2">
                          <Link to="/Products" className="nav-link text-black d-flex align-items-center">product</Link>
                        </li>
                        <li className="nav-item mx-2">
                          <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
                        </li>
                        <li className="nav-item mx-2">
                          <Link to="/Blog" className="nav-link text-black d-flex align-items-center">Blog</Link>
                        </li>
                        
                         <li className="nav-item mx-2">
                          <Link to="/Contact" className="nav-link text-black d-flex align-items-center">get in Touch</Link>
                        </li>
                
      
              <li className="nav-item mx-2 mb-2 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                 
                </form>
              </li>
    
      
              
      
              {/* Login Button */}
              <li className="nav-item mx-2">
                <Link
                  to="/login"
                  className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="mt-2 mb-5">
        <img src={image7} className="d-block w-100" alt="comic"/>
      </div>

      <section className="py-5">
  <div className="container">
    <div className="row align-items-center">

      {/* LEFT IMAGE */}
      <div className="col-md-4 mb-4 mb-md-0">
        <img
          src={image5}
          className="img-fluid rounded shadow comic-img"
          alt="comic-left"
        />
      </div>

      {/* CENTER CONTENT */}
      <div className="col-md-4 text-center">
        <h2 className="fw-bold mb-3">
          Explore the World of Comics
        </h2>

        <p className="text-muted mb-4">
          Dive into epic adventures with Marvel, DC, and Manga collections.
          Discover heroes, villains, and legendary stories all in one place.
          Discover a universe filled with heroes, villains, and epic adventures.
Explore the latest collections from Marvel, DC, and top manga series.
Find rare editions, graphic novels, and fan-favorite stories.
Immerse yourself in action, fantasy, and timeless storytelling.
Perfect for collectors, readers, and comic enthusiasts alike.
Start your journey into the world of comics today.
        </p>

        <button className="btn btn-danger px-4 py-2 fw-bold">
          Shop Now
        </button>
      </div>

      {/* RIGHT IMAGE (VERTICAL STYLE) */}
      <div className="col-md-4">
        <div className="d-flex flex-column gap-3">
          <img
            src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400&h=300"
            className="img-fluid rounded shadow comic-img"
            alt="comic-right-1"
          />
          <img
            src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400&h=300"
            className="img-fluid rounded shadow comic-img"
            alt="comic-right-2"
          />
        </div>
      </div>

    </div>
  </div>
</section>

    

<div class="container py-5">

  <div class="text-center mb-5">
    <h1 class="fw-bold text-danger">🔥 Hot Deals & Offers</h1>
    <p class="text-muted">Grab the best comic deals before they expire!</p>
  </div>

  <div class="row g-4">

   
    <div class="col-md-4">
      <div class="card deal-card shadow border-0 h-100 bg-warning-subtle">
        <img src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=600&h=300" class="card-img-top"/>
        <div class="card-body text-center">
          <h4 class="text-danger fw-bold">Flat 30% OFF</h4>
          <p>Get discount on all superhero comics.</p>
          <div class="coupon-box mb-3">COMIC30</div><br></br>
          <button class="btn btn-dark">Apply Offer</button>
        </div>
      </div>
    </div>

   
    <div class="col-md-4">
      <div class="card deal-card shadow border-0 h-100 bg-warning-subtle">
        <img src=
"https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600&h=300" class="card-img-top"/>
        <div class="card-body text-center">
          <h4 class="text-danger fw-bold">Buy 2 Get 1</h4>
          <p>Add 3 comics & get 1 free.</p>
          <div class="coupon-box mb-3">B2G1</div><br></br>
          <button class="btn btn-dark">Apply Offer</button>
        </div>
      </div>
    </div>


    <div class="col-md-4">
      <div class="card deal-card shadow border-0 h-100 bg-warning-subtle">
        <img src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=600&h=300" class="card-img-top"/>
        <div class="card-body text-center">
          <h4 class="text-danger fw-bold">Free Shipping</h4>
          <p>On orders above ₹499.</p>
          <div class="coupon-box mb-3">FREESHIP</div><br></br>
          <button class="btn btn-dark">Apply Offer</button>
        </div>
      </div>
    </div>

  </div>


  <div class="banner text-center mt-5 shadow">
    <h2 class="fw-bold">💥 Mega Comic Sale</h2>
    <p>Up to 50% OFF on Graphic Novels & Manga</p>
    <button class="btn btn-light fw-bold">Shop Now</button>
  </div>


  <div class="text-center mt-5">
    <h3 class="fw-bold">⏳ Limited Time Offer</h3>
    <p>Hurry! Deals ending soon.</p>
    <button class="btn btn-danger">Explore Deals</button>
  </div>

</div>


<footer class="text-light pt-5 bg-black">
  <div class="container">
    <div class="row">

      <div class="col-md-3 mb-4">
        <h5 class="fw-bold border-bottom pb-2">ComicVerse </h5>
        <p>
          Your ultimate comic store bringing superheroes, manga,
          and graphic novels to life anytime, anywhere.
        </p>
      </div>

     
      <div class="col-md-3 mb-4">
        <h5 class="fw-bold border-bottom pb-2">Quick Links</h5>
        <ul class="list-unstyled">
          <li><a href="#" class="footer-link">Home</a></li>
          <li><a href="#" class="footer-link">Shop</a></li>
          <li><a href="#" class="footer-link">New Arrivals</a></li>
          <li><a href="#" class="footer-link">Best Sellers</a></li>
          <li><a href="#" class="footer-link">Contact</a></li>
        </ul>
      </div>

      
      <div class="col-md-3 mb-4">
        <h5 class="fw-bold border-bottom pb-2">Reading Hours</h5>
        <p>Mon – Fri: 9:00 AM – 9:00 PM</p>
        <p>Saturday: 10:00 AM – 10:00 PM</p>
        <p>Sunday: 10:00 AM – 6:00 PM</p>
      </div>

      
      <div class="col-md-3 mb-4">
        <h5 class="fw-bold border-bottom pb-2">Join Our Newsletter</h5>
        <p>Get updates on new comics, manga & exclusive offers.</p>

        <form>
          <input type="email" class="form-control mb-3" placeholder="Enter your email"/>
          <button class="btn btn-warning w-100 fw-bold">Subscribe</button>
        </form>
      </div>

    </div>
  </div>

  <div class="text-center py-3 mt-4 bg-danger">
    <p class="mb-0">© 2026 ComicVerse | All Rights Reserved</p>
  </div>
</footer>

    
       </>
  );
}

export default About;