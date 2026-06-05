import React, { useState } from "react";
import { motion } from "framer-motion"; // Ensure framer-motion is imported
import "bootstrap/dist/css/bootstrap.min.css"; // Ensure Bootstrap is imported
import './css/Login.css'; // Ensure this file exists

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [forgotPassword, setForgotPassword] = useState(false);

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

    const handleSubmit = (e) => {
        e.preventDefault();
        setEmailError("");
        setPasswordError("");

        if (!emailRegex.test(email)) {
            setEmailError("Please enter a valid email address.");
            return;
        }

        if (!passwordRegex.test(password)) {
            setPasswordError("Password must be at least 8 characters long and contain both letters and numbers.");
            return;
        }

        setIsSubmitting(true);
        setTimeout(() => {
            alert(`Logged in with email: ${email}`);
            setIsSubmitting(false);
        }, 2000);
    };

    const handleForgotPassword = (e) => {
        e.preventDefault();
        alert(`Password reset link sent to ${email}`);
        setForgotPassword(false);
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="container mt-5 login-page"
        >
            <h2 className="text-center mb-4">{forgotPassword ? "Forgot Password" : "Login"}</h2>
            <form onSubmit={forgotPassword ? handleForgotPassword : handleSubmit} className="login-form">
                <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input
                        id="email"
                        type="email"
                        className={`form-control custom-input ${emailError ? 'is-invalid' : ''}`}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    {emailError && <div className="invalid-feedback">{emailError}</div>}
                </div>

                {!forgotPassword && (
                    <div className="form-group">
                        <label htmlFor="password">Password:</label>
                        <input
                            id="password"
                            type="password"
                            className={`form-control custom-input ${passwordError ? 'is-invalid' : ''}`}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        {passwordError && <div className="invalid-feedback">{passwordError}</div>}
                    </div>
                )}

                <button
                    type="submit"
                    className="btn btn-primary mt-3 custom-button w-100"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <div className="spinner-border spinner-border-sm" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    ) : (
                        forgotPassword ? "Send Reset Link" : "Login"
                    )}
                </button>

                {!forgotPassword ? (
                    <div className="mt-3 text-center">
                      <button
                        type="button"
                        onClick={() => setForgotPassword(true)}
                        className="btn btn-link text-decoration-none p-0"
                      >
                      Forgot Password?
                     </button>

                    </div>
                ) : (
                    <div className="mt-3 text-center">
                      <button
                     type="button"
                     onClick={() => setForgotPassword(false)}
                     className="btn btn-link text-decoration-none p-0"
                      >
                      Back to Login
                    </button>

                    </div>
                )}
            </form>
        </motion.div>
    );
};

export default Login;

