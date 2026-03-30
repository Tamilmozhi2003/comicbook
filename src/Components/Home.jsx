import React from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";
import  image1 from "../assets/images/img1.jpg";
import  image4 from "../assets/images/img3.jpg";
import  image6 from "../assets/images/img5.jpg";
function Home() {
  useEffect(() => {
  const marquee = document.getElementById("marquee");
  let position = window.innerWidth;

  function scrollMarquee() {
    position--;

    if (position < -marquee.offsetWidth) {
      position = window.innerWidth;
    }

    marquee.style.transform = `translateX(${position}px)`;

    requestAnimationFrame(scrollMarquee);
  }

  scrollMarquee();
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
      backgroundImage: `url(${image1})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      height: "70vh",
    }}
  >
    <div className="container py-5">
      <div className="row justify-content-center text-center">

       <div className="col-md-6">
  <h1 className="fw-bold  text-danger text-bold fs-1">  Step Into the World of Comics & Superheroes.</h1>

 <p className="mb-4 text-white fs-3 fw-bold ">
  Discover epic stories, legendary heroes, and the latest comic collections 
            from Marvel, DC, and manga universes
</p>


          <Link to="/products" className="btn btn-warning px-4 py-2 fw-bold">
            Explore  Comics
          </Link>
        </div>

      </div>
    </div>
  </section>
</div>




<div class="marquee-container mt-2">
  <div class="marquee-content" id="marquee">
    24/7 WhatsApp Support | Free Delivery on Orders Above Rs. 499 | Shipping all over India and the World | Cash on Delivery Available | Hassle-Free Shopping |
    New Comic Releases Every Week 🆕 | Exclusive Marvel & DC Collections 🦸 | Limited Edition Comics Available 🔥 | Shop Now & Save Big 💥💥💥
  </div>
</div>

<section id="new" className="py-5 edge">
  <div className="container-fluid">
    <div className="d-flex justify-content-between align-items-end mb-4">
      <h2 className="h1 mb-0 comic-heading" data-aos="fade-up">
        Trending Comics
      </h2>
    </div>

    <div className="row g-4">
      {[
        
        { id: 1, title: 'Naruto Vol. 1 Manga', price: 9.49, img: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?auto=format&fit=crop&q=80&w=400&h=500' },
        { id: 2, title: 'Dragon Ball Z Collector Edition', price: 21.99, img: 'https://images.unsplash.com/photo-1606112219348-204d7d8b94ee?auto=format&fit=crop&q=80&w=400&h=500' },
        { id: 3, title: 'X-Men: Dark Phoenix Saga', price: 13.99, img: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=400&h=500' },
        { id: 4, title: 'Justice League: Origin Deluxe', price: 18.49, img: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=400&h=500' },
      ].map((c, i) => (
        <div
          key={c.id}
          className="col-12 col-sm-6 col-md-4 col-lg-3"
          data-aos="fade-up"
          data-aos-delay={100 * (i % 4)}
        >
          <div className="card h-100 shadow-sm comic-card bg-danger-subtle">
            <img src={c.img} className="card-img-top" alt={c.title} />

            <div className="card-body d-flex flex-column">
              <h5 className="card-title fw-bold text-uppercase">
                {c.title}
              </h5>

              <p className="card-text text-muted mb-4">
                <span className="comic-price">${c.price.toFixed(2)}</span>
              </p>

              <div className="mt-auto d-grid gap-2">
                <button
                  className="btn btn-success comic-btn"
                  onClick={() => addToCart(c)}
                >
                  Add to Cart
                </button>

                <Link
                  to={`/product/${c.id}`}
                  className="btn btn-outline-secondary comic-btn-alt"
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
<div className="mt-2 mb-5">
  <h2>Shop for trendy styles!</h2>
  <p className="mt-2 mb-2">Discover the latest comic collections, trending heroes, and must-have graphic novels all in one place!</p>
  <img src={image4} className="d-block w-100" alt="comic"/>
</div>
   
<div className="mt-2 mb-5">
  <h2>Shop for Gift Vouchers!</h2>
  <p className="mt-2 mb-2">Surprise your loved ones with the gift of comics and imagination!
This voucher can be used to purchase any comic, manga, or graphic novel from our store.</p>
  <img src={image6} className="d-block w-100" alt="comic"/>
</div>
   

<section className="py-5">
  <div className="container">
    <div className="row g-4 text-center">

      {[
        { icon: "bi-shield-check", title: "Safe & Secure", text: "Shipping" },
        { icon: "bi-truck", title: "Free Delivery", text: "on orders above 999" },
        { icon: "bi-cash-coin", title: "Buy Now Pay", text: "Later Options" },
        { icon: "bi-gift", title: "Free Gift Wrapping", text: "(select at checkout)" },
        { icon: "bi-headset", title: "Fast Customer", text: "Support" },
        { icon: "bi-star", title: "All Mint", text: "Conditions" },
        { icon: "bi-people", title: "Trusted by over", text: "10k customers" },
        { icon: "bi-patch-check", title: "Guaranteed Certified", text: "& Premium Products" },
      ].map((item, i) => (
        <div key={i} className="col-6 col-md-3">
          <div className="feature-card p-4 h-100 bg-warning-subtle">
            <i className={`bi ${item.icon} fs-1 mb-3`}></i>
            <h6 className="fw-bold">{item.title}</h6>
            <p className="text-muted small">{item.text}</p>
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

export default Home;