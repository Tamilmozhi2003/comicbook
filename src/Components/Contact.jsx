import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function Contact() {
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


<div class="contact-header">
  <h1>📞 Contact Comic Store</h1>
  <p>We’d love to hear from you!</p>
</div>

<div class="container py-5">

  <div class="row g-4">

   
    <div class="col-md-4">
      <div class="contact-card p-4 text-center shadow bg-success-subtle">
        <div class="icon-box mb-3">
          <i class="bi bi-geo-alt"></i>
        </div>
        <h5>Address</h5>
        <p>123 Comic Street, Bangalore, India</p>
      </div>
    </div>

    <div class="col-md-4">
      <div class="contact-card p-4 text-center shadow bg-success-subtle">
        <div class="icon-box mb-3">
          <i class="bi bi-telephone"></i>
        </div>
        <h5>Phone</h5>
        <p>+91 98765 43210</p>
      </div>
    </div>

    <div class="col-md-4">
      <div class="contact-card p-4 text-center shadow bg-success-subtle">
        <div class="icon-box mb-3">
          <i class="bi bi-envelope"></i>
        </div>
        <h5>Email</h5>
        <p>support@comicstore.com</p>
      </div>
    </div>

  </div>

  
  <div class="row mt-5">
    <div class="col-md-8 mx-auto">
      <div class="card p-4 shadow border-0 contact-card bg-success-subtle">
        
        <h3 class="text-center mb-4">Send Message</h3>

        <form>
          <div class="row">
            <div class="col-md-6 mb-3">
              <input type="text" class="form-control" placeholder="Your Name" required/>
            </div>

            <div class="col-md-6 mb-3">
              <input type="email" class="form-control" placeholder="Your Email" required/>
            </div>
          </div>

          <div class="mb-3">
            <input type="text" class="form-control" placeholder="Subject"/>
          </div>

          <div class="mb-3">
            <textarea class="form-control" rows="4" placeholder="Your Message"></textarea>
          </div>

          <div class="text-center">
            <button type="submit" class="btn btn-comic px-4 py-2">
              Send Message
            </button>
          </div>

        </form>

      </div>
    </div>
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

export default Contact;