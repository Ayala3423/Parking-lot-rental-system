import React from 'react';
import '../styles/Footer.css'; // Updated path to the new CSS file

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Top section: General information and calls to action */}
                <div className="footer-top-section">
                    <div className="footer-brand">
                        <img src="/logo.png" alt="ParkIt Logo" className="footer-logo" /> {/* Replace with your actual logo */}
                        <p className="footer-tagline">ParkIt | Private Parking Rental Made Easy.</p>
                    </div>
                    <div className="footer-cta-buttons">
                        <a href="/find-parking" className="footer-button">Find Parking Now!</a>
                        <a href="/list-parking" className="footer-button primary">List Your Parking</a>
                    </div>
                </div>

                <div className="footer-divider"></div> {/* Separator line */}

                {/* Bottom section: Navigation and information */}
                <div className="footer-bottom-section">
                    <div className="footer-links-group">
                        <h3>About</h3>
                        <ul>
                            <li><a href="/about">About Us</a></li>
                            <li><a href="/faq">FAQ</a></li>
                            <li><a href="/contact">Contact Us</a></li>
                        </ul>
                    </div>

                    <div className="footer-links-group">
                        <h3>Legal Information</h3>
                        <ul>
                            <li><a href="/terms">Terms of Use</a></li>
                            <li><a href="/privacy">Privacy Policy</a></li>
                            <li><a href="/accessibility">Accessibility Statement</a></li>
                        </ul>
                    </div>

                    <div className="footer-social-newsletter">
                        <h3>Follow Us</h3>
                        <div className="footer-social-icons">
                            <a href="[Link to Facebook]" target="_blank" rel="noopener noreferrer"><img src="/icons/facebook.svg" alt="Facebook" /></a>
                            <a href="[Link to Instagram]" target="_blank" rel="noopener noreferrer"><img src="/icons/instagram.svg" alt="Instagram" /></a>
                            {/* Add more icons as needed */}
                        </div>
                        {/* You can add a short newsletter signup form here, for example */}
                        <div className="newsletter-signup">
                            <h4>Subscribe to Newsletter</h4>
                            <form>
                                <input type="email" placeholder="Your Email" aria-label="Your Email" />
                                <button type="submit">Submit</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <div className="footer-copyright">
                <p className="footer-text">© 2025 ParkIt. All rights reserved.</p>
            </div>
        </footer>
    );
}

export default Footer;
