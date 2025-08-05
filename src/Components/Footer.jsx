"use client";
import React from "react";
import service1 from "../assets/img/service-1.jpg";
import service2 from "../assets/img/service-2.jpg";
import service3 from "../assets/img/service-3.jpg";
import service4 from "../assets/img/service-4.jpg";
import service5 from "../assets/img/service-5.jpg";
import service6 from "../assets/img/service-6.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMapMarkerAlt,
  faPhoneAlt,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faTwitter,
  faLinkedinIn,
  faYoutube,
} from '@fortawesome/free-brands-svg-icons';
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <div>
      {/* <!-- Footer Start --> */}
      <div
        className="container-fluid bg-dark footer py-5 wow fadeIn"
        data-wow-delay="0.1s"
      >
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-lg-3 col-md-6">
              <h5 className="text-uppercase text-light mb-4">Our Office</h5>
              <p className="mb-2">
                <FontAwesomeIcon
                  icon={faMapMarkerAlt}
                  className="text-primary me-3"
                />
                123 Street, New York, USA
              </p>
              <p className="mb-2">
                <FontAwesomeIcon
                  icon={faPhoneAlt}
                  className="text-primary me-3"
                />{" "}
                +012 345 67890
              </p>
              <p className="mb-2">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="text-primary me-3"
                />{" "}
                info@example.com
              </p>
              <div className="d-flex pt-3">
                <Link className="btn btn-square btn-light me-2" href="/">
                  <FontAwesomeIcon icon={faTwitter}  />
                </Link>
                <Link className="btn btn-square btn-light me-2" href="/">
                      <FontAwesomeIcon icon={faFacebookF}  />
                </Link>
                <Link className="btn btn-square btn-light me-2" href="/">
                   <FontAwesomeIcon icon={faYoutube}  />
                </Link>
                <Link className="btn btn-square btn-light me-2" href="/">
                  <FontAwesomeIcon icon={faLinkedinIn}  />
                </Link>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <h5 className="text-uppercase text-light mb-4">Quick Links</h5>
              <a className="btn btn-link" href="/">
                About Us
              </a>
              <a className="btn btn-link" href="/">
                Contact Us
              </a>
              <a className="btn btn-link" href="/">
                Our Services
              </a>
              <a className="btn btn-link" href="/">
                Terms & Condition
              </a>
              <a className="btn btn-link" href="/">
                Support
              </a>
            </div>
            <div className="col-lg-3 col-md-6">
              <h5 className="text-uppercase text-light mb-4">Business Hours</h5>
              <p className="text-uppercase mb-0">Monday - Friday</p>
              <p>09:00 am - 07:00 pm</p>
              <p className="text-uppercase mb-0">Saturday</p>
              <p>09:00 am - 12:00 pm</p>
              <p className="text-uppercase mb-0">Sunday</p>
              <p>Closed</p>
            </div>
            <div className="col-lg-3 col-md-6">
              <h5 className="text-uppercase text-light mb-4">Gallery</h5>
              <div className="row g-1">
                <div className="col-4">
                  <Image
                    className="img-fluid"
                    src={service1}
                    alt="testifot"
                    height={400}
                    width={400}
                  />
                </div>
                <div className="col-4">
                  <Image
                    className="img-fluid"
                    src={service2}
                    alt="testifot"
                    height={400}
                    width={400}
                  />
                </div>
                <div className="col-4">
                  <Image
                    className="img-fluid"
                    src={service3}
                    alt="testifot"
                    height={400}
                    width={400}
                  />
                </div>
                <div className="col-4">
                  <Image
                    className="img-fluid"
                    src={service4}
                    alt="testifot"
                    height={400}
                    width={400}
                  />
                </div>
                <div className="col-4">
                  <Image
                    className="img-fluid"
                    src={service5}
                    alt="testifot"
                    height={400}
                    width={400}
                  />
                </div>
                <div className="col-4">
                  <Image
                    className="img-fluid"
                    src={service6}
                    alt="testifot"
                    height={400}
                    width={400}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- Footer End --> */}

      {/* <!-- Copyright Start --> */}
      <div className="container-fluid text-body copyright py-4">
        <div className="container">
          <div className="row">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
              &copy;{" "}
              <a className="fw-semi-bold" href="/">
                Aditi Engineering
              </a>
              , All Right Reserved.
            </div>
            <div className="col-md-6 text-center text-md-end">
              {/* <!--/*** This template is free as long as you keep the below author’s credit link/attribution link/backlink. ***/
              /*** If you'd like to use the template without the below author’s credit link/attribution link/backlink, ***/
              /*** you can purchase the Credit Removal License from "https://htmlcodex.com/credit-removal". ***/}
              Designed By{" "}
              <a className="fw-semi-bold" href="https://htmlcodex.com">
                Mayur Codex
              </a>{" "}
              Distributed by{" "}
              <a href="https://vercel.com" target="_blank">
                Vercel
              </a>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- Copyright End --> */}

      {/* <!-- Back to Top --> */}
      <a href="/" className="btn btn-lg btn-primary btn-lg-square back-to-top">
        <i className="bi bi-arrow-up"></i>
      </a>
    </div>
  );
}
