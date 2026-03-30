import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import ColorfulCube from './ColorfulCube';

function login() {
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
              <li className="nav-item mx-2  mb-2 px-2">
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
 
 <section class=" py-5">
  <div class="container">


    <div class="text-center mb-5">
      <h1 class="fw-bold">Comic Blog</h1>
      <p class="text-muted">Latest news, reviews & updates from comic world</p>
    </div>

   
    <div class="row g-4">

   
      <div class="col-md-4">
        <div class="card shadow-sm h-100 bg-primary-subtle">
          <img src="https://thecomicbookstore.in/wp-content/uploads/2024/09/comic-bags-and-boards-1-680x920.jpg" class="card-img-top"/>
          <div class="card-body">
            <h5 class="fw-bold">Top 10 Must-Read Comics</h5>
            <p class="text-muted">Discover the best comics every fan should read.</p>
            <a href="#" class="btn btn-warning btn-sm">Read More</a>
          </div>
        </div>
      </div>

     
      <div class="col-md-4">
        <div class="card shadow-sm h-100 bg-primary-subtle">
          <img src="https://thecomicbookstore.in/wp-content/uploads/2025/10/TCBS10236-680x920.jpg" class="card-img-top"/>
          <div class="card-body">
            <h5 class="fw-bold">Marvel vs DC</h5>
            <p class="text-muted">A comparison of the biggest comic universes.</p>
            <a href="#" class="btn btn-warning btn-sm">Read More</a>
          </div>
        </div>
      </div>

     
      <div class="col-md-4">
        <div class="card shadow-sm h-100 bg-primary-subtle">
          <img src="https://thecomicbookstore.in/wp-content/uploads/2026/01/TCBS10937-680x920.jpg" class="card-img-top"/>
          <div class="card-body">
            <h5 class="fw-bold">New Manga Releases</h5>
            <p class="text-muted">Check out the latest trending manga series.</p>
            <a href="#" class="btn btn-warning btn-sm">Read More</a>
          </div>
        </div>
      </div>

    </div>

  </div>
</section>
<section class="py-5">
  <div class="container">

  
    <div class="text-center mb-5">
      <h2 class="fw-bold">⭐ Customer Reviews</h2>
      <p class="text-muted">What our comic lovers say</p>
    </div>

    
    <div class="row g-4">

  
      <div class="col-md-4">
        <div class="card shadow-sm p-4 h-100 text-center bg-danger-subtle">
          <img src="https://i.pravatar.cc/100?img=1" class="rounded-circle mx-auto mb-3" width="80"/>
          <h5 class="fw-bold">Arun Kumar</h5>

          
          <div class="text-warning mb-2">
            ★★★★★
          </div>

          <p class="text-muted">
            Amazing collection of comics! Fast delivery and great quality.
          </p>
        </div>
      </div>

    
      <div class="col-md-4">
        <div class="card shadow-sm p-4 h-100 text-center bg-danger-subtle">
          <img src="https://i.pravatar.cc/100?img=5" class="rounded-circle mx-auto mb-3" width="80"/>
          <h5 class="fw-bold">Priya Sharma</h5>

          <div class="text-warning mb-2">
            ★★★★☆
          </div>

          <p class="text-muted">
            Loved the manga collection. Prices are affordable too!
          </p>
        </div>
      </div>

     
      <div class="col-md-4">
        <div class="card shadow-sm p-4 h-100 text-center bg-danger-subtle">
          <img src="https://i.pravatar.cc/100?img=8" class="rounded-circle mx-auto mb-3" width="80"/>
          <h5 class="fw-bold">Rahul Verma</h5>

          <div class="text-warning mb-2">
            ★★★★★
          </div>

          <p class="text-muted">
            Best place to buy graphic novels. Highly recommended!
          </p>
        </div>
      </div>

    </div>

  </div>
</section>
       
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

export default login;