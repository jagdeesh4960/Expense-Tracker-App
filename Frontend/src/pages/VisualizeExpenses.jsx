// src/pages/VisualizeExpenses.jsx
import React, { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  XAxis,
  YAxis,
  Bar,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { Container, Row, Col, Card, Form, Alert, Button, Spinner } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { selectAllExpenses } from "../features/expenseSlice";
import { fetchExpensesThunk } from "../features/expenseThunks";

const VisualizeExpenses = () => {
  const dispatch = useDispatch();
  const expenses = useSelector(selectAllExpenses);
  const loading = useSelector((state) => state.expenses.loading);

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28DFF"];

  // ✅ Current year & dummy registered year
  const currentYear = new Date().getFullYear();
  const userRegisteredYear = 2024; // change if needed

  // ✅ Fetch expenses on mount (like AllExpenses.jsx)
  useEffect(() => {
    dispatch(fetchExpensesThunk());
  }, [dispatch]);

  // ✅ Ensure summary is visible by default on desktop (fix for refresh/direct visit)
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth >= 768) {
      setShowSummary(true);
    }
    // we intentionally do not add a resize listener to keep change minimal
  }, []);

  // ✅ Filter States
  const [day, setDay] = useState("all");
  const [month, setMonth] = useState("all");
  const [year, setYear] = useState(String(currentYear));
  const [chartType, setChartType] = useState("Pie");
  const [trendType, setTrendType] = useState("Monthly");

  // ✅ Mobile-only toggles
  const [showFilter, setShowFilter] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  // ✅ Apply Filters
  let filteredExpenses = expenses.filter((e) => {
    const expDate = new Date(e.date);
    const expDay = expDate.toLocaleString("en-US", { weekday: "long" });
    const expMonth = expDate.getMonth();
    const expYear = expDate.getFullYear();

    return (
      (day === "all" || expDay === day) &&
      (month === "all" || expMonth === Number(month)) &&
      (year === "all" || expYear === Number(year))
    );
  });

  // ✅ Group Data by Category
  const categoryData = Object.values(
    filteredExpenses.reduce((acc, exp) => {
      if (!acc[exp.category]) {
        acc[exp.category] = { category: exp.category, amount: 0 };
      }
      acc[exp.category].amount += exp.amount;
      return acc;
    }, {})
  );

  // ✅ Line Chart Data
  let trendData = [];
  if (trendType === "Monthly") {
    trendData = Array.from({ length: 12 }, (_, i) => {
      const total = filteredExpenses
        .filter((e) => new Date(e.date).getMonth() === i)
        .reduce((sum, e) => sum + e.amount, 0);
      return {
        label: new Date(0, i).toLocaleString("en-US", { month: "short" }),
        amount: total,
      };
    }).filter((m) => m.amount > 0);
  } else if (trendType === "Yearly") {
    const yearMap = {};
    filteredExpenses.forEach((e) => {
      const y = new Date(e.date).getFullYear();
      if (!yearMap[y]) yearMap[y] = 0;
      yearMap[y] += e.amount;
    });
    trendData = Object.keys(yearMap).map((y) => ({
      label: y,
      amount: yearMap[y],
    }));
  }

  const totalAmount = categoryData.reduce((sum, c) => sum + c.amount, 0);

  const dataWithPercentage = categoryData.map((c) => ({
    ...c,
    percentage: ((c.amount / totalAmount) * 100).toFixed(1),
  }));

  // ✅ Filter Summary
  const filterSummary = `Showing expenses for: 
    ${day === "all" ? "All Days" : day}, 
    ${month === "all"
      ? "All Months"
      : new Date(0, month).toLocaleString("en-US", { month: "long" })}, 
    ${year === "all" ? "All Years" : year}`;

  return (
    <Container fluid className="mt-5">
      {/* ✅ Mobile Buttons */}
      <div
        className="d-md-none mb-3 bg-white py-2 "
        style={{
          top: "70px",
          zIndex: 9,
          marginTop: "-10px",
          position: "fixed",
          display: "flex",
          width: "100%",
          justifyContent: "space-around",
          left: "0px",
        }}
      >
        <Button
          variant={showFilter ? "primary" : "outline-primary"}
          onClick={() => {
            setShowFilter(!showFilter);
            setShowSummary(false);
          }}
        >
          ⚙️ Set Filter
        </Button>
        <Button
          variant={showSummary ? "success" : "outline-success"}
          onClick={() => {
            setShowSummary(!showSummary);
            setShowFilter(false);
          }}
        >
          📋 View Summary
        </Button>
      </div>

      <Row>
        {/* ✅ Filter Panel (Desktop: always visible | Mobile: toggle) */}
        <Col lg={4} md={5} sm={12} className="mb-3">
          {(showFilter || window.innerWidth >= 768) && (
            <Card className="shadow-sm p-3" >
              <h5 className="mb-3">Filters</h5>

              <Form.Group className="mb-3">
                <Form.Label>Select Day</Form.Label>
                <Form.Select value={day} onChange={(e) => setDay(e.target.value)}>
                  <option value="all">All Days</option>
                  {["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map(
                    (d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    )
                  )}
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Select Month</Form.Label>
                <Form.Select value={month} onChange={(e) => setMonth(e.target.value)}>
                  <option value="all">All Months</option>
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i} value={i}>
                      {new Date(0, i).toLocaleString("en-US", { month: "long" })}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Select Year</Form.Label>
                <Form.Select value={year} onChange={(e) => setYear(e.target.value)}>
                  <option value="all">All Years</option>
                  {Array.from({ length: currentYear - userRegisteredYear + 1 }, (_, i) => {
                    const yr = userRegisteredYear + i;
                    return (
                      <option key={yr} value={yr}>
                        {yr}
                      </option>
                    );
                  })}
                </Form.Select>
              </Form.Group>

              {/* ✅ Save Button (Mobile Only) */}
              <div className="d-md-none text-end">
                <Button variant="success" onClick={() => setShowFilter(false)}>
                  ✅ Save & Apply
                </Button>
              </div>
            </Card>
          )}

          {/* ✅ Summary Card (Visible on all devices when toggled) */}
          {showSummary && (
            <Card className="shadow-sm p-3 mt-3">
              <h5>Total Expenses: ₹{totalAmount % 1 === 0 ? totalAmount : totalAmount.toFixed(2)}</h5>
              <p className="text-muted small">{filterSummary}</p>
              {dataWithPercentage.length === 0 ? (
                <Alert variant="info" className="mt-2">
                  No expenses found for the selected filters.
                </Alert>
              ) : (
                <ul className="list-group mt-2">
                  {dataWithPercentage.map((c, index) => (
                    <li
                      key={index}
                      className="list-group-item d-flex justify-content-between align-items-center"
                    >
                      <span>
                        {/* {c.category} - ₹{c.amount} */}
                        <span>
                          {c.category} - ₹{c.amount % 1 === 0 ? c.amount : c.amount.toFixed(2)}
                        </span>

                      </span>
                      <span>{c.percentage}%</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="d-md-none text-end mt-3">
                <Button variant="secondary" onClick={() => setShowSummary(false)}>
                  ❌ Close
                </Button>
              </div>
            </Card>
          )}
        </Col>

        {/* ✅ Charts */}
        <Col lg={8} md={7} sm={12}>
          {loading ? (
            <div className="text-center my-5">
              <Spinner animation="border" />
            </div>
          ) : (
            <>
              {/* Chart Type Selector */}
              <div className="d-flex justify-content-between mb-2">
                <Form.Group style={{ maxWidth: "250px" }}>
                  <Form.Label>Chart Type</Form.Label>
                  <Form.Select
                    size="sm"
                    value={chartType}
                    onChange={(e) => setChartType(e.target.value)}
                  >
                    <option value="Pie">📊 Pie Chart (Distribution)</option>
                    <option value="Bar">📉 Bar Chart (Comparison)</option>
                    <option value="Line">📈 Line Chart (Trends)</option>
                  </Form.Select>
                </Form.Group>

                {chartType === "Line" && (
                  <Form.Group style={{ maxWidth: "200px" }}>
                    <Form.Label>Trend Type</Form.Label>
                    <Form.Select
                      size="sm"
                      value={trendType}
                      onChange={(e) => setTrendType(e.target.value)}
                    >
                      <option value="Monthly">📅 Monthly Trend</option>
                      <option value="Yearly">📆 Yearly Trend</option>
                    </Form.Select>
                  </Form.Group>
                )}
              </div>

              <h2 className="text-center mb-4">📊 Expense Visualization</h2>

              {/* Show Chart */}
              <div className="mb-4">
                {dataWithPercentage.length === 0 && chartType !== "Line" ? (
                  <Alert variant="warning" className="text-center">
                    🚫 No chart available because there are no expenses matching your filters.
                  </Alert>
                ) : (
                  <>
                    {/* ✅ Mobile: Horizontal Scroll */}
                    <div className="d-md-none" style={{ overflowX: "auto" }}>
                      <div style={{ minWidth: "600px" }}>
                        <ResponsiveContainer width="100%" height={350}>
                          {chartType === "Pie" ? (
                            <PieChart>
                              <Pie
                                data={dataWithPercentage}
                                dataKey="amount"
                                nameKey="category"
                                cx="50%"
                                cy="50%"
                                outerRadius={120}
                                label={(entry) => `${entry.category} (${entry.percentage}%)`}
                              >
                                {dataWithPercentage.map((_, index) => (
                                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                                ))}
                              </Pie>
                              <Tooltip
                                formatter={(val) =>
                                  `₹${Number.isInteger(val) ? val : val.toFixed(2)}`
                                }
                              />


                            </PieChart>
                          ) : chartType === "Bar" ? (
                            <BarChart data={dataWithPercentage}>
                              <XAxis dataKey="category" />
                              <YAxis />
                              <Tooltip
                                formatter={(val) =>
                                  `₹${Number.isInteger(val) ? val : val.toFixed(2)}`
                                }
                              />
                              <Legend />
                              <Bar dataKey="amount" fill="#82ca9d" />
                            </BarChart>
                          ) : (
                            <LineChart data={trendData}>
                              <XAxis dataKey="label" />
                              <YAxis />
                              <Tooltip
                                formatter={(val) =>
                                  `₹${Number.isInteger(val) ? val : val.toFixed(2)}`
                                }
                              />
                              <Legend />
                              <Line type="monotone" dataKey="amount" stroke="#8884d8" strokeWidth={2} />
                            </LineChart>
                          )}
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* ✅ Desktop/Tablet: Normal Chart */}
                    <div className="d-none d-md-block">
                      <ResponsiveContainer width="100%" height={350}>
                        {chartType === "Pie" ? (
                          <PieChart>
                            <Pie
                              data={dataWithPercentage}
                              dataKey="amount"
                              nameKey="category"
                              cx="50%"
                              cy="50%"
                              outerRadius={120}
                              label={(entry) => `${entry.category} (${entry.percentage}%)`}
                            >
                              {dataWithPercentage.map((_, index) => (
                                <Cell key={index} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            {/* <Tooltip formatter={(val) => `₹${val}`} /> */}
                            <Tooltip formatter={(val) => `₹${val % 1 === 0 ? val : val.toFixed(2)}`} />
                          </PieChart>
                        ) : chartType === "Bar" ? (
                          <BarChart data={dataWithPercentage}>
                            <XAxis dataKey="category" />
                            <YAxis />
                            <Tooltip formatter={(val) => `₹${val}`} />
                            <Legend />
                            <Bar dataKey="amount" fill="#82ca9d" />
                          </BarChart>
                        ) : (
                          <LineChart data={trendData}>
                            <XAxis dataKey="label" />
                            <YAxis />
                            <Tooltip formatter={(val) => `₹${val}`} />
                            <Legend />
                            <Line type="monotone" dataKey="amount" stroke="#8884d8" strokeWidth={2} />
                          </LineChart>
                        )}
                      </ResponsiveContainer>
                    </div>
                  </>
                )}
              </div>
            </>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default VisualizeExpenses;

