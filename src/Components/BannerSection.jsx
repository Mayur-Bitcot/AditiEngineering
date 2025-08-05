'use client';

import React from 'react';
import Image from 'next/image';
import carousel1 from '../assets/img/carousel-1.jpg';
import carousel2 from '../assets/img/carousel-2.jpg';
import carousel3 from '../assets/img/carousel-3.jpg';

export default function BannerSection  () {
  return (
    <>
      {/* Carousel Start */}
      <div className="container-fluid p-0 mb-6 wow fadeIn" data-wow-delay="0.1s">
        <div id="header-carousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="3000">
          {/* Carousel Indicators */}
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#header-carousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1">
              <Image
                src={carousel1}
                alt="Slide 1 thumbnail"
                width={100}
                height={100}
                className="img-fluid"
              />
            </button>
            <button type="button" data-bs-target="#header-carousel" data-bs-slide-to="1" aria-label="Slide 2">
              <Image
                src={carousel2}
                alt="Slide 2 thumbnail"
                width={100}
                height={100}
                className="img-fluid"
              />
            </button>
            <button type="button" data-bs-target="#header-carousel" data-bs-slide-to="2" aria-label="Slide 3">
              <Image
                src={carousel3}
                alt="Slide 3 thumbnail"
                width={100}
                height={100}
                className="img-fluid"
              />
            </button>
          </div>

          {/* Carousel Inner */}
          <div className="carousel-inner">
            {[carousel1, carousel2, carousel3].map((img, index) => (
              <div
                key={index}
                className={`carousel-item ${index === 0 ? 'active' : ''}`}
              >
                <div style={{ position: 'relative', width: '100%', height: '100vh' }}>
                  <Image
                    src={img}
                    alt={`Slide ${index + 1}`}
                    fill
                    className="w-100 object-fit-cover"
                    priority={index === 0}
                  />
                </div>
                <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
                  <h1 className="display-1 text-uppercase text-white mb-4 animated zoomIn">
                    Best Refinery Solutions
                  </h1>
                  <a href="/services" className="btn btn-primary py-3 px-4">
                    Explore More
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Carousel End */}
    </>
  );
};


