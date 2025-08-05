'use client';
import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faEnvelopeOpen} from "@fortawesome/free-solid-svg-icons";


export default function newsLetterSection(){
  return (
    <div className="container-fluid newsletter mt-6 wow fadeIn" data-wow-delay="0.1s">
        <div className="container pb-5">
            <div className="bg-white p-5 mb-5">
                <div className="row g-5">
                    <div className="col-md-6 wow fadeIn" data-wow-delay="0.3s">
                        <h1 className="display-6 text-uppercase mb-4">Newsletter</h1>
                        <div className="d-flex">
                            <FontAwesomeIcon
                                    icon={faEnvelopeOpen}
                                    // The 'fa-3x' size is handled by Font Awesome's SVG component automatically.
                                    // The 'text-primary' and 'me-4' classes are passed to your CSS framework (e.g., Bootstrap).
                                    className="fa-3x text-primary me-4"
                                    />
                            <p className="fs-5 fst-italic mb-0">Dolores sed duo clita tempor justo dolor et stet lorem kasd labore lorem ipsum.</p>
                        </div>
                    </div>
                    <div className="col-md-6 wow fadeIn" data-wow-delay="0.5s">
                        <div className="form-floating mb-3">
                            <input type="email" className="form-control border-0 bg-light" id="mail" placeholder="Your Email" />
                            <label htmlFor="mail">Your Email</label>
                        </div>
                        <button className="btn btn-primary w-100 py-3" type="submit">Submit Now</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}


