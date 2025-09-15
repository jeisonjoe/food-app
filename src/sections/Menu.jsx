import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import "../styles/menuSection.css";
import DishItem from "../components/DishItem";
import dishes from "../data/dishes";

function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("Burgers");

  const container = {
    visible: { transition: { staggerChildren: 0.3 } },
  };

  const item = {
    hidden: { y: 20, opacity: 0 },

    visible: {
      y: 0,
      opacity: 1,
    },

    exit: {
      opacity: 1,
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: 1 }}
      transition={{ ease: "easeInOut", duration: 0.8 }}
      id="menu-section"
    >
      <div className="menu-wrapper">
        <div className="title">
          <h1>
            We Offer You <br /> Different Tastes
          </h1>
        </div>
        <div className="categories-wrapper">
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="categories"
          >
            {Object.keys(dishes).map((dish) => {
              const capitalizedDish =
                dish.charAt(0).toUpperCase() + dish.slice(1);
              const key = crypto.randomUUID();
              return (
                <motion.li
                  variants={item}
                  className={
                    dish == selectedCategory ? "selected-category" : ""
                  }
                  onClick={() => setSelectedCategory(dish)}
                  key={key}
                >
                  <span>{capitalizedDish}</span>
                </motion.li>
              );
            })}
          </motion.div>
          <AnimatePresence>
            <motion.div
              variants={container}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="dishes-container"
            >
              {dishes[selectedCategory].map((item, index) => {
                return (
                  <DishItem
                    key={crypto.randomUUID()}
                    title={item.name}
                    description={item.description}
                    imgSrc={item.imgSrc}
                    price={`$` + item.price}
                    delayTime={index * 0.15}
                  />
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

export default Menu;
