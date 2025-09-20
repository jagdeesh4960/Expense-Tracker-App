// src/components/ExpenseForm.jsx
import { useState, useEffect } from "react";
import { Form, Button, Card, Row, Col, Modal } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { addExpenseThunk } from "../features/expenseThunks";
import { selectCategories, selectTotalExpensesCurrentMonth } from "../features/expenseSlice";
import { selectUser } from "../features/userSlice";


const ExpenseForm = () => {
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories);

  // ✅ get current month total expenses & salary
  const totalCurrentMonthExpenses = useSelector(selectTotalExpensesCurrentMonth);
  const salary = useSelector((state) => selectUser(state)?.salary || 0);

  const [expense, setExpense] = useState({
    title: "",
    amount: "",
    category: "Other",
    date: new Date().toISOString().split("T")[0],
  });

  // ✅ modal + pending expense
  const [showOverBudgetModal, setShowOverBudgetModal] = useState(false);
  const [pendingExpense, setPendingExpense] = useState(null);

  // ✅ track if salary exceeded already this month
  const [hasExceededSalary, setHasExceededSalary] = useState(false);

  // 🔥 reset flag when salary increases above current expenses
  useEffect(() => {
    if (salary > totalCurrentMonthExpenses) {
      setHasExceededSalary(false);
    }
  }, [salary, totalCurrentMonthExpenses]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setExpense({ ...expense, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ strong validation checks
    if (!expense.title.trim()) {
      alert("Please enter a valid title");
      return;
    }

    const amountNum = Number(expense.amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      alert("Please enter a valid positive amount");
      return;
    }

    if (!categories.includes(expense.category)) {
      alert("Please select a valid category");
      return;
    }

    const expenseDate = new Date(expense.date);
    const now = new Date();

    if (isNaN(expenseDate.getTime()) || expenseDate > now) {
      alert("Please enter a valid date (not in future)");
      return;
    }

    const isCurrentMonthExpense =
      expenseDate.getMonth() === now.getMonth() &&
      expenseDate.getFullYear() === now.getFullYear();

    const newTotal = isCurrentMonthExpense
      ? totalCurrentMonthExpenses + amountNum
      : totalCurrentMonthExpenses;

    // ✅ show confirmation only once, when exceeding salary first time
    if (salary > 0 && isCurrentMonthExpense && newTotal > salary && !hasExceededSalary) {
      setPendingExpense({ ...expense, amount: amountNum });
      setShowOverBudgetModal(true);
      return;
    }

    // ✅ otherwise add normally
    dispatch(
      addExpenseThunk({
        ...expense,
        amount: amountNum,
      })
    );

    // Reset form
    setExpense({
      title: "",
      amount: "",
      category: "Other",
      date: new Date().toISOString().split("T")[0],
    });
  };

  const confirmOverBudgetExpense = () => {
    if (pendingExpense) {
      dispatch(
        addExpenseThunk({
          ...pendingExpense,
          amount: Number(pendingExpense.amount),
        })
      );

      // mark salary exceeded, so modal won't show again this month
      setHasExceededSalary(true);

      // Reset form and modal
      setExpense({
        title: "",
        amount: "",
        category: "Other",
        date: new Date().toISOString().split("T")[0],
      });
      setPendingExpense(null);
      setShowOverBudgetModal(false);
    }
  };

  return (
    <>
      <Card className="mb-4">
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Title</Form.Label>
                  <Form.Control
                    type="text"
                    name="title"
                    value={expense.title}
                    onChange={handleChange}
                    placeholder="Enter expense title"
                    maxLength={15}   // ✅ added limit
                    required
                  />

                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Amount</Form.Label>
                  <Form.Control
                    type="number"
                    name="amount"
                    value={expense.amount}
                    onChange={handleChange}
                    placeholder="Enter amount"
                    min="0"
                    step="0.01"
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Category</Form.Label>
                  <Form.Select
                    name="category"
                    value={expense.category}
                    onChange={handleChange}
                    required
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="date"
                    value={expense.date}
                    max={new Date().toISOString().split("T")[0]}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Button variant="primary" type="submit">
              Add Expense
            </Button>
          </Form>
        </Card.Body>
      </Card>

      {/* ✅ Over budget warning modal */}
      <Modal
        show={showOverBudgetModal}
        onHide={() => setShowOverBudgetModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Budget Alert!</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          This expense will exceed your monthly salary of ₹{salary}. Are you
          spending from savings?
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowOverBudgetModal(false)}
          >
            No
          </Button>
          <Button variant="danger" onClick={confirmOverBudgetExpense}>
            Yes, Add Anyway
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ExpenseForm;
