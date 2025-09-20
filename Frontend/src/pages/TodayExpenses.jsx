// src/pages/TodayExpenses.jsx
import React, { useMemo, useEffect } from "react";
import { Container, Card, Spinner, Row, Col } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { selectAllExpenses } from "../features/expenseSlice";
import { fetchExpensesThunk } from "../features/expenseThunks";
import { motion, AnimatePresence } from "framer-motion";

const TodayExpenses = () => {
  const dispatch = useDispatch();
  const expenses = useSelector(selectAllExpenses);
  const loading = useSelector((state) => state.expenses.loading);

  useEffect(() => {
    dispatch(fetchExpensesThunk());
  }, [dispatch]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const todayExpenses = useMemo(() => {
    return expenses.filter((exp) => {
      const expDate = new Date(exp.date);
      expDate.setHours(0, 0, 0, 0);
      return expDate.getTime() === today.getTime();
    });
  }, [expenses]);

  const totalToday = todayExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <Container className="mt-4">
      <Card className="p-4 border-0" style={{ background: "#f9fafb" }}>
        <h4 className="mb-3 text-center">Today’s Expenses</h4>
        <p className="text-center text-muted">
          {new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>

        {loading ? (
          <div className="d-flex justify-content-center my-5">
            <Spinner animation="border" />
          </div>
        ) : todayExpenses.length > 0 ? (
          <>
            {/* Total Summary */}
            <Card className="mb-4 p-3 text-center border-0" style={{ background: "#e9f7ef" }}>
              <h6 className="mb-1">Total Spent Today</h6>
              <h3 className="text-success">₹{totalToday.toFixed(2)}</h3>
            </Card>

            {/* Expense List */}
            <Row className="g-3">
              <AnimatePresence>
                {todayExpenses.map((exp) => (
                  <Col xs={12} key={exp._id}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card className="p-3 border-0" style={{ background: "#ffffff" }}>
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <h6 className="mb-1">{exp.title}</h6>
                            <small className="text-muted">{exp.category}</small>
                          </div>
                          <h6 className="text-primary">₹{exp.amount.toFixed(2)}</h6>
                        </div>
                      </Card>
                    </motion.div>
                  </Col>
                ))}
              </AnimatePresence>
            </Row>
          </>
        ) : (
          <p className="text-center text-muted my-4">No expenses added today.</p>
        )}
      </Card>
    </Container>
  );
};

export default TodayExpenses;
