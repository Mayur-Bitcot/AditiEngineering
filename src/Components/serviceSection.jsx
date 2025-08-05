'use client';
import React from "react";
import service1 from "../assets/img/service-1.jpg";
import service2 from "../assets/img/service-2.jpg";
import service3 from "../assets/img/service-3.jpg";
import service4 from "../assets/img/service-4.jpg";
import service5 from "../assets/img/service-5.jpg";
import service6 from "../assets/img/service-6.jpg";
import service7 from "../assets/img/service-7.jpg";
import service8 from "../assets/img/service-8.jpg";
import Image from "next/image";

const serviceData = [
  {
    image: service1,
    title: "Metal Works",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.",
    link: "/",
    linkText: "Read More",
  },
  {
    image: service2,
    title: "Metal Works",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.",
    link: "/",
    linkText: "Read More",
  },
  {
    image: service3,
    title: "Metal Works",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.",
    link: "/",
    linkText: "Read More",
  },
  {
    image: service4,
    title: "Metal Works",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.",
    link: "/",
    linkText: "Read More",
  },
  {
    image: service5,
    title: "Metal Works",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.",
    link: "/",
    linkText: "Read More",
  },
  {
    image: service6,
    title: "Metal Works",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.",
    link: "/",
    linkText: "Read More",
  },
  {
    image: service7,
    title: "Metal Works",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.",
    link: "/",
    linkText: "Read More",
  },
  {
    image: service8,
    title: "Metal Works",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.",
    link: "/",
    linkText: "Read More",
  },
];

export default function serviceSection() {
  return (
    <div className="container-fluid service pt-6 pb-6">
      <div className="container">
        <div
          className="text-center mx-auto wow fadeInUp"
          data-wow-delay="0.1s"
          style={{ maxWidth: "600px" }}
        >
          <h1 className="display-6 text-uppercase mb-5">
            Reliable & High-Quality Welding Services
          </h1>
        </div>
        <div className="row g-4">
          {serviceData.map((items, i) => (
            <div
              key={i}
              className="col-lg-3 col-md-6 wow fadeInUp"
              data-wow-delay="0.1s"
            >
              <div className="service-item">
                <div className="service-inner pb-5">
                  <Image className="img-fluid w-100" src={items.image} height={400} width={400} alt="53w5" />
                  <div className="service-text px-5 pt-4">
                    <h4 className="text-uppercase">{items.title}</h4>
                    <p>{items.description}</p>
                  </div>
                  <a className="btn btn-light px-3" href={items.link}>
                    {items.linkText}
                    <i className="bi bi-chevron-double-right ms-1"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}         
        </div>
      </div>
    </div>
  );
}
