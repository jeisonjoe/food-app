import React, { useState } from "react";
import {
  AnimatePresence,
  animate,
  delay,
  easeInOut,
  motion,
} from "framer-motion";

function DishItem({ title, description, price, imgSrc, delayTime }) {
  const item = {
    hidden: { y: 20, opacity: 0 },

    visible: {
      y: 0,
      opacity: 1,
    },
  };
  return (
    <motion.div
      transition={{ duration: 0.3, ease: "easeInOut", delay: delayTime }}
      variants={item}
      className="card info-card dish-item"
    >
      <div className="item-details dish-details-1">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="row cta-dish">
          <span className="price">{price}</span>
          <button className="btn cart-btn btn-outline">Add To Cart</button>
        </div>
      </div>
      <img src={imgSrc} alt="" className="dish-card-img" />
    </motion.div>
  );
}

export default DishItem;
