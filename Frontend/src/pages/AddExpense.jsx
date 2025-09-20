// src/pages/AddExpense.jsx
import { useEffect, useRef } from "react";
import ExpenseForm from "../components/ExpenseForm";
import { motion } from "framer-motion";
import gsap from "gsap";

const AddExpense = () => {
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
      style={{ minHeight: "calc(100vh - 70px)", padding: "1rem" }}
    >
      <div style={{ width: "100%", maxWidth: "600px" }}>
        <h4 className="mb-3 text-center">Add New Expense</h4>
        <ExpenseForm />
      </div>
    </motion.div>
  );
};

export default AddExpense;
