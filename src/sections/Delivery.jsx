import React from "react";
import { BiBell, BiCart, BiNotification, BiTime } from "react-icons/bi";
import "../styles/deliverySection.css";

import { motion } from "framer-motion";

function Delivery() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: 1 }}
      transition={{ ease: "easeInOut", duration: 0.8 }}
      id="delivery-section"
    >
      <div className="img-wrapper">
        <img
          className="delivery-img img-1"
          src="https://images.pexels.com/photos/604969/pexels-photo-604969.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          alt=""
        />
        <img
          className="delivery-img img-2"
          src="https://images.pexels.com/photos/541216/pexels-photo-541216.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          alt=""
        />
        <img
          className="delivery-img img-3"
          src="https://images.pexels.com/photos/3789885/pexels-photo-3789885.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          alt=""
        />
      </div>
      <div className="details-wrapper">
        <h2>We Deliver Anywhere</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab laudantium
          magni commodi exercitationem a! Doloribus minus a, soluta nam
          molestiae dolor quibusdam illum voluptate aspernatur dolorum
          laboriosam facilis quaerat neque praesentium odit veritatis iste nisi!
        </p>
        <div className="cta-container">
          <div className="row">
            <button className="btn btn-contact ">Contact Us</button>
            <button className="btn btn-contact  btn-outline">View Menu</button>
          </div>
          <div className="row">
            <button className="btn-group">
              <div className="icon-container">
                <BiCart />
              </div>
              Online Order
            </button>
            <button className="btn-group">
              <div className="icon-container">
                <BiTime />
              </div>
              24/7 Service
            </button>
            <button className="btn-group">
              <div className="icon-container">
                <BiBell />
              </div>
              Reservation
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default Delivery;
