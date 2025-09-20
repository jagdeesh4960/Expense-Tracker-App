// src/pages/LastWeekExpenses.jsx
import React, { useMemo, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Container, Card, Spinner, Row, Col } from "react-bootstrap";
import { selectAllExpenses } from "../features/expenseSlice";
import { fetchExpensesThunk } from "../features/expenseThunks";
import { motion, AnimatePresence } from "framer-motion";

const LastWeekExpenses = () => {
  const dispatch = useDispatch();
  const expenses = useSelector(selectAllExpenses);
  const loading = useSelector((state) => state.expenses.loading);

  useEffect(() => {
    dispatch(fetchExpensesThunk());
  }, [dispatch]);

  const today = new Date();
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 7);
  today.setHours(23, 59, 59, 999);

  const lastWeekExpenses = useMemo(() => {
    return expenses.filter((exp) => {
      const expDate = new Date(exp.date);
      return expDate >= sevenDaysAgo && expDate <= today;
    });
  }, [expenses]);

  const total = lastWeekExpenses.reduce(
    (sum, e) => sum + parseFloat(e.amount || 0),
    0
  );

  return (
    <Container className="mt-4">
      <Card className="p-4 border-0" style={{ background: "#f9fafb" }}>
        <h4 className="mb-2 text-center">Last 7 Days Expenses</h4>
        <p className="text-center text-muted mb-4">
          {sevenDaysAgo.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
          })}{" "}
          –{" "}
          {today.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </p>

        {loading ? (
          <div className="d-flex justify-content-center my-5">
            <Spinner animation="border" />
          </div>
        ) : lastWeekExpenses.length > 0 ? (
          <>
            {/* Total Summary */}
            <Card className="mb-4 p-3 text-center border-0" style={{ background: "#e3f2fd" }}>
              <h6 className="mb-1">Total Spent in Last 7 Days</h6>
              <h3 className="text-primary">₹{total.toFixed(2)}</h3>
            </Card>

            {/* Expense List */}
            <Row className="g-3">
              <AnimatePresence>
                {lastWeekExpenses.map((exp) => (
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
                            <small className="text-muted">
                              {exp.category} •{" "}
                              {new Date(exp.date).toLocaleDateString("en-IN", {
                                weekday: "short",
                                day: "numeric",
                                month: "short",
                              })}
                            </small>
                          </div>
                          <h6 className="text-success">₹{parseFloat(exp.amount).toFixed(2)}</h6>
                        </div>
                      </Card>
                    </motion.div>
                  </Col>
                ))}
              </AnimatePresence>
            </Row>
          </>
        ) : (
          <p className="text-center text-muted my-4">
            No expenses found in the last week.
          </p>
        )}
      </Card>
    </Container>
  );
};

export default LastWeekExpenses;
