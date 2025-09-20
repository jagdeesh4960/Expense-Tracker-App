// // src/pages/AllExpenses.jsx
// import React, { useMemo, useState, useEffect } from "react";
// import { Container, Row, Col, Form, Card, Button, Spinner, Modal } from "react-bootstrap";
// import { MdEdit, MdDelete } from "react-icons/md";
// import { useSelector, useDispatch } from "react-redux";
// import { selectAllExpenses } from "../features/expenseSlice";
// import { deleteExpenseThunk, editExpenseThunk, fetchExpensesThunk } from "../features/expenseThunks";

// const categories = [
//   "Food",
//   "Transportation",
//   "Housing",
//   "Entertainment",
//   "Utilities",
//   "Healthcare",
//   "Other",
// ];

// const AllExpenses = () => {
//   const dispatch = useDispatch();
//   const expenses = useSelector(selectAllExpenses);
//   const loading = useSelector((state) => state.expenses.loading);

//   useEffect(() => {
//     dispatch(fetchExpensesThunk());
//   }, [dispatch]);

//   const currentDate = new Date();
//   const currentMonth = currentDate.getMonth();
//   const currentYear = currentDate.getFullYear();
//   const earliestYear =
//     expenses.length > 0
//       ? Math.min(...expenses.map((exp) => new Date(exp.date).getFullYear()))
//       : currentYear;

//   const [sortBy, setSortBy] = useState("latest");
//   const [day, setDay] = useState("all");
//   const [month, setMonth] = useState(currentMonth);
//   const [year, setYear] = useState(currentYear);

//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [expenseToDelete, setExpenseToDelete] = useState(null);

//   const [showEditModal, setShowEditModal] = useState(false);
//   const [expenseToEdit, setExpenseToEdit] = useState(null);
//   const [editForm, setEditForm] = useState({ title: "", category: "", amount: "", date: "" });

//   const filteredExpenses = useMemo(() => {
//     return expenses
//       .filter((exp) => {
//         const expDate = new Date(exp.date);
//         const expDay = expDate.toLocaleDateString("en-IN", { weekday: "long", timeZone: "Asia/Kolkata" });
//         const expMonth = expDate.getMonth();
//         const expYear = expDate.getFullYear();

//         const dayMatch = day === "all" || expDay === day;
//         const monthMatch = month === "all" || expMonth === month;
//         const yearMatch = year === "all" || expYear === year;

//         return dayMatch && monthMatch && yearMatch;
//       })
//       .sort((a, b) => {
//         if (sortBy === "latest") return new Date(b.date) - new Date(a.date);
//         if (sortBy === "oldest") return new Date(a.date) - new Date(b.date);
//         if (sortBy === "high") return parseFloat(b.amount) - parseFloat(a.amount);
//         if (sortBy === "low") return parseFloat(a.amount) - parseFloat(b.amount);
//         return 0;
//       });
//   }, [expenses, sortBy, day, month, year]);

//   // helper to format amounts (at most 2 decimal places, rounded)
//   const formatAmount = (amt) => {
//     const num = Number(amt) || 0;
//     const rounded = Math.round(num * 100) / 100;
//     return rounded.toLocaleString("en-IN", { maximumFractionDigits: 2 });
//   };

//   const totalCost = useMemo(
//     () => filteredExpenses.reduce((sum, exp) => sum + (parseFloat(exp.amount) || 0), 0),
//     [filteredExpenses]
//   );

//   const filterSummary = useMemo(() => {
//     const sortMap = { latest: "Latest", oldest: "Oldest", high: "Most Costly", low: "Lowest Costly" };
//     const monthName = month === "all" ? "All Months" : new Date(0, month).toLocaleString("en-IN", { month: "long" });
//     const yearName = year === "all" ? "All Years" : year;
//     const dayName = day === "all" ? "All Days" : day;
//     return `Showing expenses for ${dayName}, ${monthName} ${yearName} — sorted by ${sortMap[sortBy]}`;
//   }, [day, month, year, sortBy]);

//   const handleDeleteClick = (exp) => {
//     setExpenseToDelete(exp);
//     setShowDeleteModal(true);
//   };
//   const confirmDelete = () => {
//     if (expenseToDelete) dispatch(deleteExpenseThunk(expenseToDelete._id));
//     setExpenseToDelete(null);
//     setShowDeleteModal(false);
//   };

//   const handleEditClick = (exp) => {
//     setExpenseToEdit(exp);
//     setEditForm({
//       title: exp.title,
//       category: exp.category,
//       amount: exp.amount,
//       date: exp.date.slice(0, 16),
//     });
//     setShowEditModal(true);
//   };
//   const handleEditChange = (e) => setEditForm({ ...editForm, [e.target.name]: e.target.value });
//   const saveEdit = () => {
//     dispatch(
//       editExpenseThunk({
//         id: expenseToEdit._id,
//         updates: { ...editForm, amount: parseFloat(editForm.amount) },
//       })
//     );
//     setShowEditModal(false);
//     setExpenseToEdit(null);
//   };

//   const isMobile = typeof window !== "undefined" ? window.innerWidth < 768 : false;

//   return (
//     <Container fluid className="mt-5">
//       <Row>
//         {/* Filters */}
//         <Col lg={4} md={5} sm={12} className="mb-3">
//           {!isMobile ? (
//             <Card className="shadow-sm p-3" style={{ position: "sticky", top: "20px" }}>
//               <h5 className="mb-3">Filters & Sorting</h5>
//               <Form.Group className="mb-3">
//                 <Form.Label>Sort By</Form.Label>
//                 <Form.Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
//                   <option value="latest">Latest</option>
//                   <option value="oldest">Oldest</option>
//                   <option value="high">Most Costly</option>
//                   <option value="low">Lowest Costly</option>
//                 </Form.Select>
//               </Form.Group>
//               <Form.Group className="mb-3">
//                 <Form.Label>Select Day</Form.Label>
//                 <Form.Select value={day} onChange={(e) => setDay(e.target.value)}>
//                   <option value="all">All Days</option>
//                   {["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((d) => (
//                     <option key={d} value={d}>
//                       {d}
//                     </option>
//                   ))}
//                 </Form.Select>
//               </Form.Group>
//               <Form.Group className="mb-3">
//                 <Form.Label>Select Month</Form.Label>
//                 <Form.Select
//                   value={month}
//                   onChange={(e) => setMonth(e.target.value === "all" ? "all" : parseInt(e.target.value))}
//                 >
//                   <option value="all">All Months</option>
//                   {Array.from({ length: 12 }, (_, i) => (
//                     <option key={i} value={i}>
//                       {new Date(0, i).toLocaleString("en-IN", { month: "long" })}
//                     </option>
//                   ))}
//                 </Form.Select>
//               </Form.Group>
//               <Form.Group className="mb-3">
//                 <Form.Label>Select Year</Form.Label>
//                 <Form.Select value={year} onChange={(e) => setYear(e.target.value === "all" ? "all" : parseInt(e.target.value))}>
//                   <option value="all">All Years</option>
//                   {Array.from({ length: currentYear - earliestYear + 1 }, (_, i) => {
//                     const yr = earliestYear + i;
//                     return (
//                       <option key={yr} value={yr}>
//                         {yr}
//                       </option>
//                     );
//                   })}
//                 </Form.Select>
//               </Form.Group>
//               <Card className="p-3 bg-light">
//                 <h6>Total Cost</h6>
//                 <h4 className="text-success">₹{formatAmount(totalCost)}</h4>
//               </Card>
//             </Card>
//           ) : (
//             <Card
//               className="shadow-sm p-2 mb-2"
//               style={{
//                 position: "fixed",
//                 top: "60px",
//                 left: 0,
//                 right: 0,
//                 zIndex: 999,
//               }}
//             >
//               <Row className="g-2">
//                 <Col xs={6}>
//                   <Form.Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
//                     <option value="latest">Latest</option>
//                     <option value="oldest">Oldest</option>
//                     <option value="high">Most Costly</option>
//                     <option value="low">Lowest Costly</option>
//                   </Form.Select>
//                 </Col>
//                 <Col xs={6}>
//                   <Form.Select value={year} onChange={(e) => setYear(e.target.value === "all" ? "all" : parseInt(e.target.value))}>
//                     <option value="all">All Years</option>
//                     {Array.from({ length: currentYear - earliestYear + 1 }, (_, i) => {
//                       const yr = earliestYear + i;
//                       return (
//                         <option key={yr} value={yr}>
//                           {yr}
//                         </option>
//                       );
//                     })}
//                   </Form.Select>
//                 </Col>
//                 <Col xs={6}>
//                   <Form.Select value={day} onChange={(e) => setDay(e.target.value)}>
//                     <option value="all">All Days</option>
//                     {["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((d) => (
//                       <option key={d} value={d}>
//                         {d}
//                       </option>
//                     ))}
//                   </Form.Select>
//                 </Col>
//                 <Col xs={6}>
//                   <Form.Select
//                     value={month}
//                     onChange={(e) => setMonth(e.target.value === "all" ? "all" : parseInt(e.target.value))}
//                   >
//                     <option value="all">All Months</option>
//                     {Array.from({ length: 12 }, (_, i) => (
//                       <option key={i} value={i}>
//                         {new Date(0, i).toLocaleString("en-IN", { month: "long" })}
//                       </option>
//                     ))}
//                   </Form.Select>
//                 </Col>
//                 <Col xs={12} className="text-center fw-bold text-success">
//                   Total: ₹{formatAmount(totalCost)}
//                 </Col>
//               </Row>
//             </Card>
//           )}
//         </Col>

//         {/* Expense List */}
//         <Col
//           lg={8}
//           md={7}
//           sm={12}
//           style={{
//             overflowY: isMobile ? "auto" : "visible",
//             maxHeight: isMobile ? "calc(100vh - 140px)" : "none",
//             paddingTop: isMobile ? "80px" : 0,
//             paddingRight: 10,
//           }}
//         >
//           <Card className="shadow-sm p-3">
//             <h5 className="mb-2">All Expenses</h5>

//             {/* Highlighted summary */}
//             <div className="mb-3 p-2 bg-light border-start border-3 border-primary rounded">
//               <small className="text-muted">{filterSummary}</small>
//             </div>

//             {loading ? (
//               <div className="text-center">
//                 <Spinner animation="border" />
//               </div>
//             ) : filteredExpenses.length > 0 ? (
//               <ul className="list-group">
//                 {filteredExpenses.map((exp, index) => {
//                   const formattedDate = new Date(exp.date).toLocaleDateString("en-IN", {
//                     timeZone: "Asia/Kolkata",
//                     day: "2-digit",
//                     month: "short",
//                     year: "numeric",
//                   });
//                   const formattedAmount = formatAmount(exp.amount);

//                   return (
//                     <li
//                       key={exp._id}
//                       className="list-group-item d-flex justify-content-between align-items-start py-3"
//                     >
//                       <div style={{ flex: 1, paddingRight: 12 }}>
//                         <div className="d-flex align-items-start justify-content-between">
//                           <strong className="fs-6">
//                             {index + 1}. {exp.title || "Untitled"}
//                           </strong>
//                         </div>
//                         <div className="text-muted small mt-1">{exp.category}</div>
//                         <div className="text-muted small">{formattedDate}</div>
//                       </div>

//                       {/* Right column: amount + actions */}
//                       <div style={{ minWidth: 140 }} className="d-flex flex-column align-items-end">
//                         <div className="d-flex align-items-center">
//                           <div className="fw-bold fs-5">₹{formattedAmount}</div>

//                           {/* Desktop icons: shown inline beside amount (md and up) */}
//                           <div className="d-none d-md-flex align-items-center ms-2">
//                             <Button
//                               variant="outline-primary"
//                               size="sm"
//                               className="me-1"
//                               onClick={() => handleEditClick(exp)}
//                               aria-label={`Edit ${exp.title || "expense"}`}
//                             >
//                               <MdEdit />
//                             </Button>
//                             <Button
//                               variant="outline-danger"
//                               size="sm"
//                               onClick={() => handleDeleteClick(exp)}
//                               aria-label={`Delete ${exp.title || "expense"}`}
//                             >
//                               <MdDelete />
//                             </Button>
//                           </div>
//                         </div>

//                         {/* Mobile icons: shown below amount (only on small screens) */}
//                         <div className="mt-2 d-flex d-md-none gap-2">
//                           <Button
//                             variant="outline-primary"
//                             size="sm"
//                             onClick={() => handleEditClick(exp)}
//                             aria-label={`Edit ${exp.title || "expense"}`}
//                           >
//                             <MdEdit />
//                           </Button>
//                           <Button
//                             variant="outline-danger"
//                             size="sm"
//                             onClick={() => handleDeleteClick(exp)}
//                             aria-label={`Delete ${exp.title || "expense"}`}
//                           >
//                             <MdDelete />
//                           </Button>
//                         </div>
//                       </div>
//                     </li>
//                   );
//                 })}
//               </ul>
//             ) : (
//               <p className="text-center text-muted">No expenses found</p>
//             )}
//           </Card>
//         </Col>
//       </Row>

//       {/* Delete Modal */}
//       <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
//         <Modal.Header closeButton>
//           <Modal.Title>Confirm Delete</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           Are you sure you want to delete <strong>{expenseToDelete?.title || "this expense"}</strong>?
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
//             Cancel
//           </Button>
//           <Button variant="danger" onClick={confirmDelete}>
//             Delete
//           </Button>
//         </Modal.Footer>
//       </Modal>

//       {/* Edit Modal */}
//       <Modal show={showEditModal} onHide={() => setShowEditModal(false)} centered>
//         <Modal.Header closeButton>
//           <Modal.Title>Edit Expense</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <Form>
//             <Form.Group className="mb-2">
//               <Form.Label>Title</Form.Label>
//               <Form.Control type="text" name="title" value={editForm.title} onChange={handleEditChange} />
//             </Form.Group>
//             <Form.Group className="mb-2">
//               <Form.Label>Category</Form.Label>
//               <Form.Select name="category" value={editForm.category} onChange={handleEditChange}>
//                 {categories.map((c) => (
//                   <option key={c} value={c}>
//                     {c}
//                   </option>
//                 ))}
//               </Form.Select>
//             </Form.Group>
//             <Form.Group className="mb-2">
//               <Form.Label>Amount</Form.Label>
//               <Form.Control type="number" step="0.01" name="amount" value={editForm.amount} onChange={handleEditChange} />
//             </Form.Group>
//             <Form.Group className="mb-2">
//               <Form.Label>Date</Form.Label>
//               <Form.Control type="datetime-local" name="date" value={editForm.date} onChange={handleEditChange} />
//             </Form.Group>
//           </Form>
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={() => setShowEditModal(false)}>
//             Cancel
//           </Button>
//           <Button variant="primary" onClick={saveEdit}>
//             Save
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </Container>
//   );
// };

// export default AllExpenses;


































// src/pages/AllExpenses.jsx
import React, { useMemo, useState, useEffect } from "react";
import { Container, Row, Col, Form, Card, Button, Spinner, Modal } from "react-bootstrap";
import { MdEdit, MdDelete } from "react-icons/md";
import { useSelector, useDispatch } from "react-redux";
import { selectAllExpenses } from "../features/expenseSlice";
import { deleteExpenseThunk, editExpenseThunk, fetchExpensesThunk } from "../features/expenseThunks";

const categories = [
  "Food",
  "Transportation",
  "Housing",
  "Entertainment",
  "Utilities",
  "Healthcare",
  "Other",
];

const AllExpenses = () => {
  const dispatch = useDispatch();
  const expenses = useSelector(selectAllExpenses);
  const loading = useSelector((state) => state.expenses.loading);

  useEffect(() => {
    dispatch(fetchExpensesThunk());
  }, [dispatch]);

  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  const earliestYear =
    expenses.length > 0
      ? Math.min(...expenses.map((exp) => new Date(exp.date).getFullYear()))
      : currentYear;

  const [sortBy, setSortBy] = useState("latest");
  const [day, setDay] = useState("all");
  const [month, setMonth] = useState(currentMonth);
  const [year, setYear] = useState(currentYear);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [expenseToDelete, setExpenseToDelete] = useState(null);

  const [showEditModal, setShowEditModal] = useState(false);
  const [expenseToEdit, setExpenseToEdit] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", category: "", amount: "", date: "" });

  const filteredExpenses = useMemo(() => {
    return expenses
      .filter((exp) => {
        const expDate = new Date(exp.date);
        const expDay = expDate.toLocaleDateString("en-IN", { weekday: "long", timeZone: "Asia/Kolkata" });
        const expMonth = expDate.getMonth();
        const expYear = expDate.getFullYear();

        const dayMatch = day === "all" || expDay === day;
        const monthMatch = month === "all" || expMonth === month;
        const yearMatch = year === "all" || expYear === year;

        return dayMatch && monthMatch && yearMatch;
      })
      .sort((a, b) => {
        if (sortBy === "latest") return new Date(b.date) - new Date(a.date);
        if (sortBy === "oldest") return new Date(a.date) - new Date(b.date);
        if (sortBy === "high") return parseFloat(b.amount) - parseFloat(a.amount);
        if (sortBy === "low") return parseFloat(b.amount) - parseFloat(a.amount);
        return 0;
      });
  }, [expenses, sortBy, day, month, year]);

  const formatAmount = (amt) => {
    const num = Number(amt) || 0;
    const rounded = Math.round(num * 100) / 100;
    return rounded.toLocaleString("en-IN", { maximumFractionDigits: 2 });
  };

  const totalCost = useMemo(
    () => filteredExpenses.reduce((sum, exp) => sum + (parseFloat(exp.amount) || 0), 0),
    [filteredExpenses]
  );

  const filterSummary = useMemo(() => {
    const sortMap = { latest: "Latest", oldest: "Oldest", high: "Most Costly", low: "Lowest Costly" };
    const monthName = month === "all" ? "All Months" : new Date(0, month).toLocaleString("en-IN", { month: "long" });
    const yearName = year === "all" ? "All Years" : year;
    const dayName = day === "all" ? "All Days" : day;
    return `Showing expenses for ${dayName}, ${monthName} ${yearName} — sorted by ${sortMap[sortBy]}`;
  }, [day, month, year, sortBy]);

  const handleDeleteClick = (exp) => {
    setExpenseToDelete(exp);
    setShowDeleteModal(true);
  };
  const confirmDelete = () => {
    if (expenseToDelete) dispatch(deleteExpenseThunk(expenseToDelete._id));
    setExpenseToDelete(null);
    setShowDeleteModal(false);
  };

  const handleEditClick = (exp) => {
    setExpenseToEdit(exp);
    setEditForm({
      title: exp.title,
      category: exp.category,
      amount: exp.amount,
      date: exp.date.slice(0, 16),
    });
    setShowEditModal(true);
  };
  const handleEditChange = (e) => setEditForm({ ...editForm, [e.target.name]: e.target.value });
  const saveEdit = () => {
    dispatch(
      editExpenseThunk({
        id: expenseToEdit._id,
        updates: { ...editForm, amount: parseFloat(editForm.amount) },
      })
    );
    setShowEditModal(false);
    setExpenseToEdit(null);
  };

  const isMobile = typeof window !== "undefined" ? window.innerWidth < 768 : false;

  return (
    <Container fluid className=" mt-5  ">
      <Row>
                

        {/* Filters */}
        <Col lg={4} md={5} sm={12} className="mb-3">
          {!isMobile ? (
            <Card
              className="shadow-sm p-3"
              style={{
                position: "sticky",
                top: "20px",
                height: "calc(100vh-60px)", // full height for sticky
                overflowY: "auto", // allow scrolling inside filters if needed
              }}
            >

              <h5 className="mb-3">Filters & Sorting</h5>
              <Form.Group className="mb-3">
                <Form.Label>Sort By</Form.Label>
                <Form.Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="latest">Latest</option>
                  <option value="oldest">Oldest</option>
                  <option value="high">Most Costly</option>
                  <option value="low">Lowest Costly</option>
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Select Day</Form.Label>
                <Form.Select value={day} onChange={(e) => setDay(e.target.value)}>
                  <option value="all">All Days</option>
                  {["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Select Month</Form.Label>
                <Form.Select
                  value={month}
                  onChange={(e) => setMonth(e.target.value === "all" ? "all" : parseInt(e.target.value))}
                >
                  <option value="all">All Months</option>
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i} value={i}>
                      {new Date(0, i).toLocaleString("en-IN", { month: "long" })}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Select Year</Form.Label>
                <Form.Select value={year} onChange={(e) => setYear(e.target.value === "all" ? "all" : parseInt(e.target.value))}>
                  <option value="all">All Years</option>
                  {Array.from({ length: currentYear - earliestYear + 1 }, (_, i) => {
                    const yr = earliestYear + i;
                    return (
                      <option key={yr} value={yr}>
                        {yr}
                      </option>
                    );
                  })}
                </Form.Select>
              </Form.Group>
              <Card className="p-3 bg-light">
                <h6>Total Cost</h6>
                <h4 className="text-success">₹{formatAmount(totalCost)}</h4>
              </Card>
            </Card>
          ) : (
            <Card
              className="shadow-sm p-2 mb-2"
              style={{
                position: "fixed",
                top: "50px",
                left: 0,
                right: 0,
                zIndex: 999,
              }}
            >
              {/* Mobile filters remain unchanged */}
              <Row className="g-2">
                <Col xs={6}>
                  <Form.Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="latest">Latest</option>
                    <option value="oldest">Oldest</option>
                    <option value="high">Most Costly</option>
                    <option value="low">Lowest Costly</option>
                  </Form.Select>
                </Col>
                <Col xs={6}>
                  <Form.Select value={year} onChange={(e) => setYear(e.target.value === "all" ? "all" : parseInt(e.target.value))}>
                    <option value="all">All Years</option>
                    {Array.from({ length: currentYear - earliestYear + 1 }, (_, i) => {
                      const yr = earliestYear + i;
                      return (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      );
                    })}
                  </Form.Select>
                </Col>
                <Col xs={6}>
                  <Form.Select value={day} onChange={(e) => setDay(e.target.value)}>
                    <option value="all">All Days</option>
                    {["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </Form.Select>
                </Col>
                <Col xs={6}>
                  <Form.Select
                    value={month}
                    onChange={(e) => setMonth(e.target.value === "all" ? "all" : parseInt(e.target.value))}
                  >
                    <option value="all">All Months</option>
                    {Array.from({ length: 12 }, (_, i) => (
                      <option key={i} value={i}>
                        {new Date(0, i).toLocaleString("en-IN", { month: "long" })}
                      </option>
                    ))}
                  </Form.Select>
                </Col>
                <Col xs={12} className="text-center fw-bold text-success">
                  Total: ₹{formatAmount(totalCost)}
                </Col>
              </Row>
            </Card>
          )}
        </Col>

        {/* Expense List */} 
         <Col
          lg={8}
          md={7}
          sm={12}
          className="expense-list-col" 
          style={{
            overflowY: !isMobile ? "auto" : "visible",
            maxHeight: !isMobile ? "calc(100vh - 40px)" : "none", // scrollable only on desktop
            paddingTop: isMobile ? "80px" : 0,
            paddingRight: 10,
          }} 
         > 

          <Card className="shadow-sm p-3">
            <h5 className="mb-2">All Expenses</h5>

            {/* Highlighted summary */}
            <div className="mb-3 p-2 bg-light border-start border-3 border-primary rounded">
              <small className="text-muted">{filterSummary}</small>
            </div>

            {loading ? (
              <div className="text-center">
                <Spinner animation="border" />
              </div>
            ) : filteredExpenses.length > 0 ? (
              <ul className="list-group">
                {filteredExpenses.map((exp, index) => {
                  const formattedDate = new Date(exp.date).toLocaleDateString("en-IN", {
                    timeZone: "Asia/Kolkata",
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  });
                  const formattedAmount = formatAmount(exp.amount);

                  return (
                    <li
                      key={exp._id}
                      className="list-group-item d-flex justify-content-between align-items-start py-3"
                    >
                      <div style={{ flex: 1, paddingRight: 12 }}>
                        <div className="d-flex align-items-start justify-content-between">
                          <strong className="fs-6">
                            {index + 1}. {exp.title || "Untitled"}
                          </strong>
                        </div>
                        <div className="text-muted small mt-1">{exp.category}</div>
                        <div className="text-muted small">{formattedDate}</div>
                      </div>

                      {/* Right column: amount + actions */}
                      <div style={{ minWidth: 140 }} className="d-flex flex-column align-items-end">
                        <div className="d-flex align-items-center">
                          <div className="fw-bold fs-5">₹{formattedAmount}</div>

                          {/* Desktop icons */}
                          <div className="d-none d-md-flex align-items-center ms-2">
                            <Button
                              variant="outline-primary"
                              size="sm"
                              className="me-1"
                              onClick={() => handleEditClick(exp)}
                              aria-label={`Edit ${exp.title || "expense"}`}
                            >
                              <MdEdit />
                            </Button>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => handleDeleteClick(exp)}
                              aria-label={`Delete ${exp.title || "expense"}`}
                            >
                              <MdDelete />
                            </Button>
                          </div>
                        </div>

                        {/* Mobile icons */}
                        <div className="mt-2 d-flex d-md-none gap-2">
                          <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => handleEditClick(exp)}
                            aria-label={`Edit ${exp.title || "expense"}`}
                          >
                            <MdEdit />
                          </Button>
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => handleDeleteClick(exp)}
                            aria-label={`Delete ${exp.title || "expense"}`}
                          >
                            <MdDelete />
                          </Button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="text-center text-muted">No expenses found</p>
            )}
          </Card>
        </Col>
      </Row>

      {/* Delete Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete <strong>{expenseToDelete?.title || "this expense"}</strong>?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Edit Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Expense</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>Title</Form.Label>
              <Form.Control type="text" name="title" value={editForm.title} onChange={handleEditChange} />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Category</Form.Label>
              <Form.Select name="category" value={editForm.category} onChange={handleEditChange}>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Amount</Form.Label>
              <Form.Control type="number" step="0.01" name="amount" value={editForm.amount} onChange={handleEditChange} />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Date</Form.Label>
              <Form.Control type="datetime-local" name="date" value={editForm.date} onChange={handleEditChange} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={saveEdit}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default AllExpenses;



