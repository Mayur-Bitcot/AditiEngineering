'use client';
import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHammer,faDollarSign, faCheckDouble ,faTools } from '@fortawesome/free-solid-svg-icons';

const featureData = [
    {
        icon : faHammer,
        title: "Quality Welding",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.",
        link: "/",
        linkText: "Read More"
    },
    {
        icon : faDollarSign,
        title: "Affordable Pricing",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.",
        link: "/",
        linkText: "Read More"
    },
    {
        icon : faCheckDouble,
        title: "Best Welder",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.",
        link: "/",
        linkText: "Read More"
    },
    {
        icon : faTools,
        title: "Quality Tools",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur tellus augue.",
        link: "/",
        linkText: "Read More"   
    }

]

const OurFeatureSection = () => {
    return (
        <div className="container-fluid pt-6 pb-6">
            <div className="container pt-4">
                <div className="row g-0 feature-row wow fadeIn" data-wow-delay="0.1s">
                    {
                        featureData.map((items,i)=>(
                        <div className="col-md-6 col-lg-3 wow fadeIn" data-wow-delay="0.3s" key={i}>
                            <div className="feature-item border h-100">
                                <div className="feature-icon btn-xxl-square bg-primary mb-4 mt-n4">
                                    <FontAwesomeIcon icon={items.icon} className="text-white" size="2x" />
                                </div>
                                <div className="p-5 pt-0">
                                    <h5 className="text-uppercase mb-3">{items.title}</h5>
                                    <p>{items.description}</p>
                                    <a className="position-relative text-body text-uppercase small d-flex justify-content-between"
                                        href={items.link}><b className="bg-white pe-3">{items.linkText}</b>
                                        <i className="bi bi-arrow-right bg-white ps-3"></i>                                     
                                        </a>
                                </div>
                            </div>
                        </div>
                        ))
                    }                  
                </div>
            </div>
        </div>
    );
};

export default OurFeatureSection;