import React from 'react'

export default function mapSection (){
  return (
    <div className="container-fluid px-0 wow fadeInUp" data-wow-delay="0.5s">
      <iframe
        className="w-100 h-100"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17370817.452231154!2d72.10537024860193!3d20.757048319108105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e1!3m2!1sen!2sin!4v1754463382472!5m2!1sen!2sin"
        title="Google Map of New York, USA"
        frameBorder="0"
        style={{ minHeight: "450px", border: "0" }}
        allowFullScreen=""
        aria-hidden="false"
      ></iframe>
    </div>
  )
}




