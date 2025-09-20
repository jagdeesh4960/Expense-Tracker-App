// src/pages/ExpenseSummaryPage.jsx
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { Card } from "react-bootstrap";
import ExpenseSummary from "../components/ExpenseSummary";

const ExpenseSummaryPage = () => {
  const containerRef = useRef(null);

   useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );
    }
  }, []);

  return (
    <motion.div
      ref={containerRef}
      className="d-flex justify-content-center align-items-start"
      style={{
        minHeight: "100vh",
        padding: "1rem",
        background: "linear-gradient(135deg, #f8f9fa, #e9ecef)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{ width: "100%", maxWidth: "650px" }}
      >
        <Card
          className="border-0"
          style={{
            borderRadius: "14px",
            padding: "1.5rem",
            background: "white",
          }}
        >
          <ExpenseSummary />
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default ExpenseSummaryPage;
