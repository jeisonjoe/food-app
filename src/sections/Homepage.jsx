import React from "react";
import {
  BiFoodMenu,
  BiFoodTag,
  BiHeart,
  BiPlayCircle,
  BiSearch,
} from "react-icons/bi";

import { animate, cubicBezier, motion } from "framer-motion";

import { AiFillStar } from "react-icons/ai";

import dishplate from "../images/dishplate.png";
import salmonDish from "../images/salmonwithfish.jpg";

import "../styles/homepage.css";
import Navbar from "../components/Navbar";

function Homepage() {
  const container = {
    show: {
      transition: {
        staggerChildren: 0.35,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: 50,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        ease: cubicBezier(0.6, -0.95, 0.08, 0.95),
        duration: 1,
      },
    },
    exit: {
      opacity: 0,
      y: -50,
      transition: {
        ease: cubicBezier(0.6, 0.95, 0.08, 0.95),
        duration: 0.8,
      },
    },
  };

  const itemImgSection = {
    hidden: {
      opacity: 0,
      x: 100,
    },
    show: {
      opacity: 1,
      x: 0,
      transition: {
        ease: cubicBezier(0.6, 0.95, 0.08, 0.95),
        duration: 1.6,
      },
    },
  };

  return (
    <div id="home">
      <Navbar />
      <div className="container-wrapper">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          exit="exit"
          className="container details-container"
        >
          <motion.span variants={item} className="greetings">
            Welcome to FoodyDots 😍
          </motion.span>
          <motion.h2 variants={item}>
            Food you love, <br />
            delivered to you
          </motion.h2>
          <motion.p variants={item}>
            Welcome to FoodyDots, your ultimate destination for delectable
            culinary delights. Our food shop is a haven for food enthusiasts
            seeking the perfect blend of flavors and high-quality ingredients.
          </motion.p>
          <motion.div variants={item} className="cta">
            <button className="btn btn-explore">Explore Menu</button>
            <button className="btn watch-video-btn">
              <BiPlayCircle className="play-btn" />
              <span>Watch Video</span>
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          exit="exit"
          className="container image-dish"
        >
          <motion.div variants={itemImgSection} className="img-container">
            <img
              className="dish-plate-img"
              src={dishplate}
              alt="plate containing dishes"
            />
            <motion.div
              variants={itemImgSection}
              className="card dish-item item-1"
            >
              <div className="right-img">
                <img src={salmonDish} alt="" />
              </div>
              <div className="dish-details">
                <p>Salad with salmon</p>
                <div className="star-rating">
                  <AiFillStar />
                  <AiFillStar />
                  <AiFillStar />
                  <AiFillStar />
                </div>
                <span className="item-price">$7.50</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default Homepage;
