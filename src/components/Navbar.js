import React from "react";
import { Link } from "react-router-dom"; // Correctly import Link
import "bootstrap/dist/css/bootstrap.min.css"; // Ensure Bootstrap is imported

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
            <Link className="navbar-brand" to="/">Travel Genie</Link>
            <button
                className="navbar-toggler"
                type="button"
                data-toggle="collapse"
                data-target="#navbarNav"
                aria-controls="navbarNav"
                aria-expanded="false"
                aria-label="Toggle navigation"
            >
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav ml-auto">
                    <li className="nav-item">
                        <Link className="nav-link" to="/bucket-list">Bucket List</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/destinations">Destinations</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/planner">Itinerary Planner</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/memories">Memories</Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;


 /* import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Navbar = () => {
    return (
        <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="navbar navbar-expand-lg navbar-light bg-light"
        >
            <div className="container">
                <Link className="navbar-brand" to="/">
                    Travel Genie
                </Link>
                <div className="collapse navbar-collapse">
                    <ul className="navbar-nav ml-auto">
                        <li className="nav-item">
                            <Link className="nav-link" to="/">
                                Home
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/login">
                                Login
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar; */
