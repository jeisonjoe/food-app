import React from "react";

import "../styles/infosection.css";
import FeatureCard from "../components/FeatureCard";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

function Info() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.4, // Set the desired threshold value here
  });

  const initial = { opacity: 0, y: -20 };
  const whileInView = { opacity: 1, y: 0 };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: -20 }}
      animate={inView ? whileInView : initial}
      transition={{ ease: "easeInOut", duration: 0.8 }}
      id="info-section"
    >
      <div className="info-card-container">
        <FeatureCard
          title={`Enjoy Your Organic Food`}
          description=" A delicious baked dish topped with cheese, tomato sauce, and various
          toppings, served on a round dough base."
          imgSrc="https://images.pexels.com/photos/2641886/pexels-photo-2641886.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        />

        <FeatureCard
          title="Enjoy Your Delicious Food"
          description=" A moist and decadent dessert made with chocolate-flavored cake layers, often frosted with chocolate icing or ganache."
          imgSrc="https://images.pexels.com/photos/1211887/pexels-photo-1211887.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        />
      </div>
    </motion.div>
  );
}

export default Info;
