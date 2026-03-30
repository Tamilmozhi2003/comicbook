import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import Aos from 'aos';
import 'Aos/dist/aos.css';
import  image2 from "../assets/images/img2.jpg";
function product() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);

 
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
      <div className="text-dark">
        <section
          className="text-center text-white d-flex align-items-center justify-content-center"
          style={{
            backgroundImage: `url(${image2})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "70vh",
          }}
        >
          
        </section>
      </div>
      
<section id="graphic-novels" className="py-5 edge">
  <div className="container-fluid">
    <div className="d-flex justify-content-between align-items-end mb-4">
      <h2 className="h1 mb-0 comic-heading" data-aos="fade-up">
        Graphic Novels Collection
      </h2>
    </div>

    <div className="row g-4">
      {[
        {
          id: 101,
          title: 'Lethal protector',
          price: 1240.99,
          img:'https://thecomicbookstore.in/wp-content/uploads/2026/03/TCBS11647-680x920.jpg'
        },
        {
          id: 102,
          title: 'spider-man:miles morales vol.4',
          price: 1700.99,
          img:  'https://thecomicbookstore.in/wp-content/uploads/2026/03/TCBS11643-680x920.jpg'
        },
        {
          id: 103,
          title: 'justice league',
          price: 1199.0,
          img:  'https://thecomicbookstore.in/wp-content/uploads/2026/03/TCBS11634-680x920.jpg'
        },
        {
          id: 104,
          title: 'Absolute wonder woman vol.2',
          price: 1499.00,
          img:'https://thecomicbookstore.in/wp-content/uploads/2026/03/TCBS11662-680x920.jpg'
        },
        
      ].map((c, i) => (
        <div
          key={c.id}
          className="col-12 col-sm-6 col-md-4 col-lg-3"
          data-aos="fade-left"
          data-aos-delay={100 * (i % 4)}
        >
          <div className="card h-100 shadow-sm comic-card bg-primary-subtle">
            <img src={c.img} className="card-img-top" alt={c.title} />

            <div className="card-body d-flex flex-column">
              <h5 className="card-title fw-bold text-uppercase">
                {c.title}
              </h5>

              <p className="card-text text-muted mb-4">
                <span className="comic-price">
                  ${c.price.toFixed(2)}
                </span>
              </p>

              <div className="mt-auto d-grid gap-2">
                <button
                  className="btn btn-primary comic-btn"
                  onClick={() => addToCart(c)}
                >
                  Add to Cart
                </button>

                <Link
                  to={`/product/${c.id}`}
                  className="btn btn-outline-dark comic-btn-alt"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>


</section>
<section id="graphic-novels" className="py-5 edge">
  <div className="container-fluid">
    <div className="d-flex justify-content-between align-items-end mb-4">
      <h2 className="h1 mb-0 comic-heading" data-aos="fade-up">
        VIZ MEDIA  
        </h2>
    </div>

    <div className="row g-4">
      {[
        {
          id: 101,
          title: 'Naruto BOX Set 3 volumes49-72',
          price: 1240.99,
          img:'https://thecomicbookstore.in/wp-content/uploads/2025/04/TCBS9233-A-680x920.jpg'
        },
        {
          id: 102,
          title: 'Naruto Box set 2 vol:28-48',
          price: 1700.99,
          img:  'https://thecomicbookstore.in/wp-content/uploads/2025/04/TCBS9232-A-680x920.jpg'
        },
        {
          id: 103,
          title: 'One piece Box set:2 skypiea and water seven',
          price: 1199.0,
          img:  'https://thecomicbookstore.in/wp-content/uploads/2026/01/TCBS7965-680x920.jpg'
        },
        {
          id: 104,
          title: 'one piece Box set vol.3',
          price: 1499.00,
          img:'https://thecomicbookstore.in/wp-content/uploads/2026/01/TCBS11347-680x920.jpg'
        },
        
      ].map((c, i) => (
        <div
          key={c.id}
          className="col-12 col-sm-6 col-md-4 col-lg-3"
          data-aos="fade-left"
          data-aos-delay={100 * (i % 4)}
        >
          <div className="card h-100 shadow-sm comic-card bg-primary-subtle">
            <img src={c.img} className="card-img-top" alt={c.title} />

            <div className="card-body d-flex flex-column">
              <h5 className="card-title fw-bold text-uppercase">
                {c.title}
              </h5>

              <p className="card-text text-muted mb-4">
                <span className="comic-price">
                  ${c.price.toFixed(2)}
                </span>
              </p>

              <div className="mt-auto d-grid gap-2">
                <button
                  className="btn btn-primary comic-btn"
                  onClick={() => addToCart(c)}
                >
                  Add to Cart
                </button>

                <Link
                  to={`/product/${c.id}`}
                  className="btn btn-outline-dark comic-btn-alt"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}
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

export default product;