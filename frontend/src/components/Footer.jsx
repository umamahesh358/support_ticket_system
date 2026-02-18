import React from "react";

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer__inner">
                <div>
                    <div className="footer__brand">Support Desk</div>
                    <p className="footer__text">
                        AI-powered ticket management built for modern teams. Classify,
                        prioritize, and resolve issues faster than ever.
                    </p>
                </div>

                <div>
                    <h4 className="footer__heading">Product</h4>
                    <ul className="footer__links">
                        <li><a className="footer__link" href="#">Dashboard</a></li>
                        <li><a className="footer__link" href="#">Tickets</a></li>
                        <li><a className="footer__link" href="#">Analytics</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="footer__heading">Company</h4>
                    <ul className="footer__links">
                        <li><a className="footer__link" href="#">About</a></li>
                        <li><a className="footer__link" href="#">Blog</a></li>
                        <li><a className="footer__link" href="#">Careers</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="footer__heading">Contact</h4>
                    <ul className="footer__links">
                        <li><a className="footer__link" href="mailto:support@desk.io">support@desk.io</a></li>
                        <li><a className="footer__link" href="#">Twitter</a></li>
                        <li><a className="footer__link" href="#">GitHub</a></li>
                    </ul>
                </div>
            </div>

            <div className="footer__bottom">
                &copy; {year} Support Desk. All rights reserved.
            </div>
        </footer>
    );
}
