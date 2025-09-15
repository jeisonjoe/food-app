import React from "react";

import "../styles/teamSection.css";
import members from "../data/teamMembers";

import { cubicBezier, motion } from "framer-motion";

function Team() {
  const container = {
    show: {
      transition: {
        staggerChildren: 0.15,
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

  return (
    <div id="team-section">
      <motion.div
        variants={container}
        whileInView="show"
        viewport={{ once: true }}
        initial="hidden"
        className="title"
      >
        <motion.h1 variants={item}>Our Team</motion.h1>
      </motion.div>
      <motion.div
        variants={container}
        viewport={{ once: true }}
        whileInView="show"
        initial="hidden"
        exit="exit"
        className="team-members"
      >
        {members.map((member) => {
          return (
            <motion.div variants={item} key={member.id} className="team-member">
              <img className="member" src={member.image} alt="" />
              <motion.div variants={item} className="member-details">
                <h3>{member.name}</h3>
                <span>{member.role}</span>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

export default Team;
