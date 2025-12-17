import React from 'react';
import { motion } from 'framer-motion';

interface RevealTextProps {
  children: string;
  className?: string;
  delay?: number;
  mode?: 'word' | 'char';
}

export const RevealText: React.FC<RevealTextProps> = ({ children, className = "", delay = 0, mode = 'char' }) => {
  const sentence = children.split("");
  
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: delay * 0.1 }
    })
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 50, // Come from below
    },
  };

  return (
    <motion.span
      className={`inline-block whitespace-nowrap ${className}`} // whitespace-nowrap ensures words stay together visually in flex but span allows wrapping parent
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
    >
      {sentence.map((char, index) => (
        <motion.span variants={child} key={index} className="inline-block relative">
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.span>
  );
};