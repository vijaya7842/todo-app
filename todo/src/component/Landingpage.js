import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import getStartedImg from '../assets/getStarted.png'; 

const Landingpage = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/login"); // Navigate to LoginPage
  };

  return (
    <div>

      {/* Navbar with shaded background */}
      <nav className="navbar navbar-expand-lg position-absolute w-100 px-1 shadow-sm bg-transparent" style={{ top: 0 }}>
        <div className="container-fluid justify-content-between">
          <a className="navbar-brand text-dark fw-bold" href="/">
            TO-DO
          </a>
        </div>
      </nav>

      {/* Header Section */}
      <header className="vh-100 d-flex align-items-center" style={{ backgroundColor: '#FFF2CC' }}>
        <div className="container">
          <div className="row align-items-center">

            {/* Left Side - Image */}
            <div className="col-lg-6 col-md-12 text-center order-1 mb-4 mb-lg-0">
              <motion.img
                src={getStartedImg}
                alt="Get Started"
                className="img-fluid"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5 }}
              />
            </div>

            {/* Right Side - Text */}
            <div className="col-lg-6 col-md-12 text-center text-lg-start order-2">
              <motion.h1
                style={{ color: '#333', fontWeight: '700' }}
                className="mb-3"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                Get Organized Your Life!
              </motion.h1>

              <motion.p
                style={{ color: '#444', fontSize: '1.2rem' }}
                className="mb-4"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
              >
                Today is a simple and effective to-do list and task manager app which helps you manage time.
              </motion.p>

              <motion.button
                style={{ backgroundColor: '#FFD84D', color: '#333', border: 'none' }}
                className="px-5 py-3 rounded-pill d-flex align-items-center gap-2 mx-auto mx-lg-0"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                onClick={handleGetStarted} // Navigate to login page
              >
                Get Started <i className="bi bi-arrow-right-circle-fill"></i>
              </motion.button>
            </div>

          </div>
        </div>
      </header>

    </div>
  )
}

export default Landingpage;
