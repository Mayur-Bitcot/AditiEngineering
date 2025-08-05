"use client";
import Image from "next/image";
import React from "react";
import testimonial1 from "../assets/img/testimonial-1.jpg";
import testimonial2 from "../assets/img/testimonial-2.jpg";
import testimonial3 from "../assets/img/testimonial-3.jpg";
import testimonial4 from "../assets/img/testimonial-4.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import "animate.css/animate.min.css";
import Slider from "react-slick";

export default function testimonialSection() {
 
  // Custom Next Arrow Component
function NextArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div className={className} style={{ ...style, display: "block" }} onClick={onClick}>
      <i className="bi bi-arrow-right"></i>
    </div>
  );
}

// Custom Prev Arrow Component (optional)
function PrevArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div className={className} style={{ ...style, display: "block" }} onClick={onClick}>
      <i className="bi bi-arrow-left"></i>
    </div>
  );
}

 const settings = {    
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <div className="container-fluid pt-6 pb-6">
      <div className="container">
        <div
          className="text-center mx-auto wow fadeInUp"
          data-wow-delay="0.1s"
          style={{ maxWidth: "600px" }}
        >
          <h1 className="display-6 text-uppercase mb-5">
            What They’re Talking About Our Welding Work
          </h1>
        </div>
        <div className="row g-5 align-items-center">
          <div className="col-lg-5 wow fadeInUp" data-wow-delay="0.3s">
            <div className="testimonial-img">
              <div className="animated flip infinite">
                <Image
                  className="img-fluid"
                  src={testimonial1}
                  alt=""
                  height={100}
                  width={100}
                />
              </div>
              <div className="animated flip infinite">
                <Image
                  className="img-fluid"
                  src={testimonial2}
                  alt=""
                  height={100}
                  width={100}
                />
              </div>
              <div className="animated flip infinite">
                <Image
                  className="img-fluid"
                  src={testimonial3}
                  alt=""
                  height={100}
                  width={100}
                />
              </div>
              <div className="animated flip infinite">
                <Image
                  className="img-fluid"
                  src={testimonial4}
                  alt=""
                  height={100}
                  width={100}
                />
              </div>
            </div>
          </div>
          <div className="col-lg-7 wow fadeInUp" data-wow-delay="0.5s">
            <div className="testimonial-carousel">
              <Slider {...settings}>
                <div className="testimonial-item">
                  <div className="d-flex align-items-center mb-4">
                    <Image
                      className="img-fluid"
                      src={testimonial1}
                      alt=""
                      height={100}
                      width={100}
                    />
                    <div className="ms-3">
                      <div className="mb-2">
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                      </div>
                      <h5 className="text-uppercase">Client Name</h5>
                      <span>Profession</span>
                    </div>
                  </div>
                  <p className="fs-5">
                    Dolores sed duo clita tempor justo dolor et stet lorem kasd
                    labore dolore lorem ipsum. At lorem lorem magna ut et,
                    nonumy et labore et tempor diam tempor erat.
                  </p>
                </div>
                <div className="testimonial-item">
                  <div className="d-flex align-items-center mb-4">
                    <Image
                      className="img-fluid"
                      src={testimonial2}
                      alt=""
                      height={100}
                      width={100}
                    />
                    <div className="ms-3">
                      <div className="mb-2">
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                      </div>
                      <h5 className="text-uppercase">Client Name</h5>
                      <span>Profession</span>
                    </div>
                  </div>
                  <p className="fs-5">
                    Dolores sed duo clita tempor justo dolor et stet lorem kasd
                    labore dolore lorem ipsum. At lorem lorem magna ut et,
                    nonumy et labore et tempor diam tempor erat.
                  </p>
                </div>
                <div className="testimonial-item">
                  <div className="d-flex align-items-center mb-4">
                    <Image
                      className="img-fluid"
                      src={testimonial3}
                      alt=""
                      height={100}
                      width={100}
                    />
                    <div className="ms-3">
                      <div className="mb-2">
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                      </div>
                      <h5 className="text-uppercase">Client Name</h5>
                      <span>Profession</span>
                    </div>
                  </div>
                  <p className="fs-5">
                    Dolores sed duo clita tempor justo dolor et stet lorem kasd
                    labore dolore lorem ipsum. At lorem lorem magna ut et,
                    nonumy et labore et tempor diam tempor erat.
                  </p>
                </div>
                <div className="testimonial-item">
                  <div className="d-flex align-items-center mb-4">
                    <Image
                      className="img-fluid"
                      src={testimonial4}
                      alt=""
                      height={100}
                      width={100}
                    />
                    <div className="ms-3">
                      <div className="mb-2">
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                        <FontAwesomeIcon
                          icon={faStar}
                          className="text-primary"
                        />
                      </div>
                      <h5 className="text-uppercase">Client Name</h5>
                      <span>Profession</span>
                    </div>
                  </div>
                  <p className="fs-5">
                    Dolores sed duo clita tempor justo dolor et stet lorem kasd
                    labore dolore lorem ipsum. At lorem lorem magna ut et,
                    nonumy et labore et tempor diam tempor erat.
                  </p>
                </div>
              </Slider>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
