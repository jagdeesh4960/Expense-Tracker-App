// src/components/ExpenseSummary.jsx
import { Card, Row, Col } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchExpensesThunk } from "../features/expenseThunks";
import { selectTotalExpensesCurrentMonth } from "../features/expenseSlice";
import {
  CircularProgressbar,
  buildStyles,
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const ExpenseSummary = () => {
  const dispatch = useDispatch();
  const salary = useSelector((state) => state.user.user?.salary || 0);
  const totalExpenses = useSelector(selectTotalExpensesCurrentMonth);
  const remainingBudget = salary - totalExpenses;

  useEffect(() => {
    dispatch(fetchExpensesThunk());
  }, [dispatch]);

  const percentageSpent = salary > 0 ? (totalExpenses / salary) * 100 : 0;

  const getColor = (percent) => {
    if (percent < 50) return "#198754"; // green
    if (percent < 75) return "#ffc107"; // yellow
    return "#dc3545"; // red
  };

  const currentMonthName = new Date().toLocaleString("en-IN", { month: "long" });

  return (
    <Card
      className="mb-4 shadow-sm expense-summary-card  "
    >
      <Card.Body>
        <h5 className="mb-0 text-primary fw-bold text-center">
          Expense Summary - {currentMonthName}
        </h5>

        <Row className="align-items-center h-100">
          {/* Progress circle (left) */}
          <Col md={5} className="d-flex justify-content-center mb-3 mb-md-0">
            <div className="circle-wrapper">
              <CircularProgressbar
                value={percentageSpent}
                strokeWidth={10}
                styles={buildStyles({
                  pathColor: getColor(percentageSpent),
                  trailColor: "#e9ecef",
                  textColor: "#0d6efd",
                  textSize: "18px", // bigger text
                })}
                text={`${percentageSpent.toFixed(1)}%`}
              />
            </div>
          </Col>

          {/* Text info (right) */}
          <Col md={7}>
            <div className="ps-md-4  text-md-start">
              <p className="mb-4 fs-5">
                <small className="text-muted">Monthly Salary</small>
                <br />
                <strong>₹{salary}</strong>
              </p>
              <p className="mb-4 fs-5">
                <small className="text-muted">Total Expenses</small>
                <br />
                <strong>₹{totalExpenses.toFixed(2)}</strong>
              </p>
              <p className="mb-0 fs-5">
                <small className="text-muted">Remaining Budget</small>
                <br />
                <strong
                  className={remainingBudget < 0 ? "text-danger" : "text-success"}
                >
                  ₹{remainingBudget.toFixed(2)}
                </strong>
              </p>
            </div>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default ExpenseSummary;
