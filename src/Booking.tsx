import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import ReservationScreen from "./ReservationScreen";
import IntroScreen from "./IntroScreen";

export default function Booking() {
  const [showText, setShowText] = useState(false);
  const [currentComponent, setCurrentComponent] = useState(1);

  // Animation Variants
  const slideVariants = {
    hidden: (direction) => ({
      y: direction > 0 ? "100%" : "-100%", // Slide in from the bottom or top
      opacity: 0,
    }),
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "tween", duration: 0.5 },
    },
    exit: (direction) => ({
      y: direction < 0 ? "100%" : "-100%", // Slide out to the bottom or top
      opacity: 0,
      transition: { type: "tween", duration: 0.5 },
    }),
  };

  // Track Slide Direction
  const [direction, setDirection] = useState(1);

  const switchToComponentTwo = () => {
    setDirection(1); // Forward
    setCurrentComponent(2);
  };

  const switchToComponentOne = () => {
    setDirection(-1); // Backward
    setCurrentComponent(1);
  };

  useEffect(() => {
    // Show the text after 1 second
    const timer = setTimeout(() => {
      setShowText(true);
    }, 1000);

    // Cleanup the timer when the component unmounts
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-screen w-screen bg-orange-50">
      <AnimatePresence custom={direction} mode="wait">
        {currentComponent === 1 && (
          <motion.div
            key="component-one"
            className="absolute top-0 left-0 h-full w-full"
            variants={slideVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            custom={direction}
          >
            <IntroScreen
              switchToComponentTwo={switchToComponentTwo}
              showText={showText}
            />
          </motion.div>
        )}
        {currentComponent === 2 && (
          <motion.div
            key="component-two"
            className="absolute top-0 left-0 h-full w-full"
            variants={slideVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            custom={direction}
          >
            <ReservationScreen switchToComponentOne={switchToComponentOne} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
