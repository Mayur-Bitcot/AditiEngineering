// header with bootstrap offcanvas menu create here
'use client';
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from 'react';
import { Offcanvas } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import logo from '../assets/img/aditi-logs.png'; // Adjust the path as necessary
import Image from "next/image";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF } from '@fortawesome/free-brands-svg-icons';
import { faTwitter } from '@fortawesome/free-brands-svg-icons';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';



export default function Header() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);


  


  return (
    <header >
          {/* <!-- Spinner Start --> */}
 
    {/* <!-- Spinner End --> */}


    {/* <!-- Topbar Start --> */}
    <div className="container-fluid bg-primary text-white d-none d-lg-flex wow fadeIn" data-wow-delay="0.1s">
        <div className="container py-2">
            <div className="d-flex align-items-center">
                <Link href="/">
                    <Image src={logo} alt="Logo" style={{ width: "100px", height: "auto" }} />
                </Link>
                <div className="ms-auto d-flex align-items-center">
                    <small className="ms-4"><i className="fa fa-map-marker-alt me-3"></i>123 Street, New York, USA</small>
                    <small className="ms-4"><i className="fa fa-envelope me-3"></i>info@example.com</small>
                    <small className="ms-4"><i className="fa fa-phone-alt me-3"></i>+012 345 67890</small>
                    <div className="ms-3 d-flex">

                        <Link className="btn btn-sm-square btn-light text-primary ms-2" href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                          <FontAwesomeIcon icon={faFacebookF} />
                          </Link>

                        <Link className="btn btn-sm-square btn-light text-primary ms-2" href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                          <FontAwesomeIcon icon={faTwitter} /><i className="fab fa-twitter"></i>
                        </Link>

                        <Link className="btn btn-sm-square btn-light text-primary ms-2" href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                          <FontAwesomeIcon icon={faLinkedin} /><i className="fab fa-twitter"></i>
                        </Link>        

                    </div>
                </div>
            </div>
        </div>
    </div>
    {/* <!-- Topbar End --> */}


    {/* <!-- Navbar Start --> */}
    <div className="container-fluid bg-white sticky-top wow fadeIn" data-wow-delay="0.1s">
        <div className="container">
            <nav className="navbar navbar-expand-lg bg-white navbar-light p-lg-0">
                <Link href="index.html" className="navbar-brand d-lg-none">
                    <Image src={logo} alt="Logo" style={{ width: "100px", height: "auto" }} />
                </Link>
                <button type="button" className="navbar-toggler me-0" data-bs-toggle="collapse"
                    data-bs-target="#navbarCollapse">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarCollapse">
                    <div className="navbar-nav">
                        <Link href="/" className="nav-item nav-link active">Home</Link>
                        <Link href="/about" className="nav-item nav-link">About</Link>
                        <Link href="/services" className="nav-item nav-link">Services</Link>
                        <div className="nav-item dropdown">
                            <Link href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Pages</Link>
                            <div className="dropdown-menu bg-light rounded-0 rounded-bottom m-0">
                                <Link href="feature.html" className="dropdown-item">Features</Link>
                                <Link href="team.html" className="dropdown-item">Our Team</Link>
                                <Link href="testimonial.html" className="dropdown-item">Testimonial</Link>
                                <Link href="appoinment.html" className="dropdown-item">Appoinment</Link>
                                <Link href="404.html" className="dropdown-item">404 Page</Link>
                            </div>
                        </div>
                        <Link href="/contact" className="nav-item nav-link">Contact</Link>
                    </div>
                    <div className="ms-auto d-none d-lg-block">
                        <Link href="" className="btn btn-primary py-2 px-3">Get A Quote</Link>
                    </div>
                </div>
            </nav>
        </div>
    </div>
    {/* <!-- Navbar End --> */}

      <Offcanvas show={show} onHide={handleClose} placement="end">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Menu</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <ul classNameName="navbar-nav">
            <li classNameName={`nav-item ${pathname === '/' ? 'active' : ''}`}>
              <Link href="/" classNameName="nav-link">Home</Link>
            </li>
            <li classNameName={`nav-item ${pathname === '/blog' ? 'active' : ''}`}>
              <Link href="/blog" classNameName="nav-link">Blog</Link>
            </li>
          </ul>
        </Offcanvas.Body>
      </Offcanvas>
    </header>
  );
}