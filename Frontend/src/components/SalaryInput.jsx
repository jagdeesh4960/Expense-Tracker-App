import { useState, useEffect } from "react";
import { Form, Button, Card } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { updateSalaryThunk } from "../features/userThunks";

const SalaryInput = () => {
  const dispatch = useDispatch();

  const currentSalary = useSelector((state) => state.user.user?.salary);

  const [salary, setSalaryInput] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (currentSalary !== undefined && currentSalary !== null) {
      setSalaryInput(currentSalary);
    }
  }, [currentSalary]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateSalaryThunk({ salary: Number(salary) }));
    setIsEditing(false);
  };

  const isSalarySet = currentSalary !== null && currentSalary !== undefined && currentSalary !== 0;

  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title>
          {isSalarySet ? "Your Monthly Salary" : "Set Monthly Salary"}
        </Card.Title>

        {!isSalarySet ? (
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Monthly Salary</Form.Label>
              <Form.Control
                type="number"
                value={salary}
                onChange={(e) => setSalaryInput(e.target.value)}
                placeholder="Enter your monthly salary"
                min="0"
                required
              />
            </Form.Group>

            <Button variant="primary" type="submit">
              Set Salary
            </Button>
          </Form>
        ) : (
          <>
            {isEditing ? (
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Update Salary</Form.Label>
                  <Form.Control
                    type="number"
                    value={salary}
                    onChange={(e) => setSalaryInput(e.target.value)}
                    min="0"
                    required
                  />
                </Form.Group>

                <Button variant="success" type="submit">
                  Save Salary
                </Button>{" "}
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSalaryInput(currentSalary);
                    setIsEditing(false);
                  }}
                >
                  Cancel
                </Button>
              </Form>
            ) : (
              <div>
                <h5 className="mb-3">₹ {currentSalary}</h5>
                <Button variant="warning" onClick={() => setIsEditing(true)}>
                  Update Salary
                </Button>
              </div>
            )}
          </>
        )}
      </Card.Body>
    </Card>
  );
};

export default SalaryInput;
