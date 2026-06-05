import React from "react";
import { motion } from "framer-motion"; // Ensure framer-motion is imported

const Home = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.5 }}
            className="container text-center mt-5"
        >
            <h1>Welcome to Travel Genie</h1>
            <p>Your ultimate platform to plan, organize, and relive your trips.</p>
        </motion.div>
    );
};

export default Home;


