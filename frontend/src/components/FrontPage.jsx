import React from 'react';
import { Link } from 'react-router-dom';
import './FrontPage.css'; // Make sure this CSS file is in the same directory or adjust path

export default function FrontPage() {
  return (
    <div className="front-page-container">
      <header className="hero-section text-center text-white">
        <div className="container">
          <h1 className="display-3 fw-bold mb-4 animate__animated animate__fadeInDown">
            Your Culinary Journey Starts Here
          </h1>
          <p className="lead mb-5 animate__animated animate__fadeInUp animate__delay-1s">
            Discover, save, and share your favorite recipes from around the globe.
          </p>
          <div className="d-flex justify-content-center gap-3 animate__animated animate__fadeInUp animate__delay-2s">
            <Link to="/login" className="btn btn-warning btn-lg fw-bold px-4">
              Log In
            </Link>
            {/* Changed to /app as per the new routing for the main app content */}
            <Link to="/app" className="btn btn-outline-light btn-lg fw-bold px-4">
              Continue as Guest
            </Link>
          </div>
        </div>
      </header>

      <section className="features-section py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5 text-dark fw-bold animate__animated animate__fadeIn">
            What We Offer
          </h2>
          <div className="row text-center g-4">
            <div className="col-md-4 animate__animated animate__fadeInLeft animate__delay-1s">
              <div className="feature-card p-4 rounded shadow-sm h-100">
                <i className="bi bi-search fs-1 text-primary mb-3"></i>
                <h4 className="fw-bold mb-2">Explore Vast Recipes</h4>
                <p>Dive into a world of culinary delights with our extensive recipe collection.</p>
              </div>
            </div>
            <div className="col-md-4 animate__animated animate__fadeInUp animate__delay-1-5s">
              <div className="feature-card p-4 rounded shadow-sm h-100">
                <i className="bi bi-heart-fill fs-1 text-danger mb-3"></i>
                <h4 className="fw-bold mb-2">Save Your Favorites</h4>
                <p>Keep track of recipes you love, all in one personalized place.</p>
              </div>
            </div>
            <div className="col-md-4 animate__animated animate__fadeInRight animate__delay-2s">
              <div className="feature-card p-4 rounded shadow-sm h-100">
                <i className="bi bi-share-fill fs-1 text-success mb-3"></i>
                <h4 className="fw-bold mb-2">Share & Connect</h4>
                <p>Share your cooking triumphs and connect with fellow food enthusiasts.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section text-center text-white py-5">
        <div className="container">
          <h2 className="fw-bold mb-4 animate__animated animate__zoomIn">Ready to Cook?</h2>
          <p className="lead mb-4 animate__animated animate__zoomIn animate__delay-1s">
            Join our community or start exploring as a guest right now!
          </p>
          <div className="d-flex justify-content-center gap-3 animate__animated animate__zoomIn animate__delay-1-5s">
            <Link to="/register" className="btn btn-info btn-lg fw-bold px-4">
              Sign Up
            </Link>
            {/* Changed to /app as per the new routing for the main app content */}
            <Link to="/app" className="btn btn-outline-light btn-lg fw-bold px-4">
              Browse Recipes
            </Link>
          </div>
        </div>
      </section>

      <footer className="footer-section text-center py-3 bg-dark text-white-50">
        <div className="container">
          <p className="mb-0">&copy; {new Date().getFullYear()} Your Recipe App. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}