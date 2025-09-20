// src/components/LastMonthExpenses.jsx
import React, { useMemo, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Container, Card, Spinner, Badge } from "react-bootstrap";
import { selectAllExpenses } from "../features/expenseSlice";
import { fetchExpensesThunk } from "../features/expenseThunks";
import { Calendar3, CurrencyRupee } from "react-bootstrap-icons";

const LastMonthExpenses = () => {
  const dispatch = useDispatch();
  const expenses = useSelector(selectAllExpenses);
  const loading = useSelector((state) => state.expenses.loading);

  useEffect(() => {
    dispatch(fetchExpensesThunk());
  }, [dispatch]);

  const lastMonthExpenses = useMemo(() => {
    const today = new Date();
    const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    return expenses.filter((exp) => {
      const expDate = new Date(exp.date);
      return expDate >= lastMonth && expDate < thisMonth;
    });
  }, [expenses]);

  const total = lastMonthExpenses.reduce(
    (sum, e) => sum + parseFloat(e.amount || 0),
    0
  );

  return (
    <Container className="mt-4">
      <Card className="shadow-md border-0 rounded-1 overflow-hidden">
        {/* Header */}
        <Card.Header
          className="d-flex justify-content-between align-items-center text-white fw-bold"
          style={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          }}
        >
          <span>
            <Calendar3 className="me-2" />
            Last Month Expenses
          </span>
          <span>
            <CurrencyRupee className="me-1" />
            {total.toFixed(2)}
          </span>
        </Card.Header>

        <Card.Body>
          {loading ? (
            <div className="text-center my-4">
              <Spinner animation="border" variant="primary" />
              <p className="mt-2 text-muted">Loading last month’s expenses...</p>
            </div>
          ) : lastMonthExpenses.length > 0 ? (
            <ul className="list-group list-group-flush">
              {lastMonthExpenses.map((exp) => (
                <li
                  key={exp._id}
                  className="list-group-item d-flex justify-content-between align-items-center py-3"
                >
                  <div>
                    <strong>{exp.title}</strong>
                    <div className="small text-muted">
                      {new Date(exp.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })}
                    </div>
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <Badge bg="secondary" pill>
                      {exp.category || "General"}
                    </Badge>
                    <span className="fw-bold text-success">
                      ₹{parseFloat(exp.amount).toFixed(2)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted text-center my-4">
              No expenses found for last month.
            </p>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default LastMonthExpenses;
