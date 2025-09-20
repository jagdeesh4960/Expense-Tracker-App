// src/pages/Insights.jsx
import React, { useMemo, useEffect } from "react";
import { Card, Container, Row, Col } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { selectAllExpenses } from "../features/expenseSlice";
import { fetchExpensesThunk } from "../features/expenseThunks"; // ✅ use thunk
import { selectUser } from "../features/userSlice";
import {
  Cash,
  Calendar,
  PieChart,
  ArrowUpCircle,
  ArrowDownCircle,
  Award,
  ListCheck,
  GraphUp,
  Wallet2,
  Percent,
  PiggyBank,
  BarChart,
} from "react-bootstrap-icons";

const formatMonth = (key) => {
  if (!key) return "N/A";
  const [year, month] = key.split("-");
  const date = new Date(parseInt(year, 10), parseInt(month, 10) - 1);
  return date.toLocaleString("default", { month: "long", year: "numeric" });
};

const Insights = () => {
  const dispatch = useDispatch();
  const expenses = useSelector(selectAllExpenses);
  const user = useSelector(selectUser);
  const salary = user?.salary || 0;
  const currentYear = new Date().getFullYear();

  // ✅ Fetch expenses when component mounts
  useEffect(() => {
    if (!expenses || expenses.length === 0) {
      dispatch(fetchExpensesThunk());
    }
  }, [dispatch]);

  const stats = useMemo(() => {
    const expensesThisYear = expenses.filter(
      (e) => new Date(e.date).getFullYear() === currentYear
    );

    if (!expensesThisYear.length) {
      return [
        {
          title: `No expenses recorded in ${currentYear}`,
          value: `You don't have any expenses for ${currentYear} yet. Add transactions to see insights and statistics here.`,
          icon: <Cash size={32} color="#6c757d" />,
        },
      ];
    }

    const totalSpent = expensesThisYear.reduce((sum, e) => sum + e.amount, 0);
    const groupedByMonth = {};
    const groupedByCategory = {};
    let highestExpenseItem = null;
    let highestExpenseAmount = -Infinity;

    expensesThisYear.forEach((e) => {
      const date = new Date(e.date);
      const key = `${date.getFullYear()}-${date.getMonth() + 1}`;
      groupedByMonth[key] = (groupedByMonth[key] || 0) + e.amount;
      groupedByCategory[e.category] =
        (groupedByCategory[e.category] || 0) + e.amount;

      if (e.amount > highestExpenseAmount) {
        highestExpenseAmount = e.amount;
        highestExpenseItem = e;
      }
    });

    const monthEntries = Object.entries(groupedByMonth);
    const highestMonthEntry = monthEntries.reduce(
      (max, entry) => (entry[1] > max[1] ? entry : max),
      monthEntries[0]
    );
    const lowestMonthEntry = monthEntries.reduce(
      (min, entry) => (entry[1] < min[1] ? entry : min),
      monthEntries[0]
    );

    const categoryEntries = Object.entries(groupedByCategory);
    const sortedCategories = categoryEntries.sort((a, b) => b[1] - a[1]);
    const topCategoryEntry = sortedCategories[0] || [null, 0];
    const leastCategoryEntry =
      sortedCategories[sortedCategories.length - 1] || [null, 0];

    const top3Categories = sortedCategories
      .slice(0, 3)
      .map((c, i) => `${i + 1}. ${c[0]} (₹${c[1].toFixed(2)})`)
      .join(", ");

    const distinctMonthsCount = new Set(
      expensesThisYear.map((e) => new Date(e.date).getMonth())
    ).size;
    const avgMonthly =
      distinctMonthsCount > 0 ? totalSpent / distinctMonthsCount : 0;

    let salaryExceededCount = 0;
    if (salary > 0) {
      for (const [, amount] of monthEntries) {
        if (amount > salary) salaryExceededCount++;
      }
    }

    const currentMonthKey = `${currentYear}-${new Date().getMonth() + 1}`;
    const currentMonthExpense = groupedByMonth[currentMonthKey] || 0;
    const salaryUsedPercent =
      salary > 0
        ? ((currentMonthExpense / salary) * 100).toFixed(1) + "%"
        : "N/A";
    const savingsEstimate =
      salary > 0
        ? `₹${(salary - currentMonthExpense).toFixed(2)}`
        : "N/A";

    return [
      {
        title: `Total Expenses (${currentYear})`,
        value: `You spent a total of ₹${totalSpent.toFixed(
          2
        )} during ${currentYear}.`,
        icon: <Cash size={32} color="#007bff" />,
      },
      {
        title: "Average Monthly Spending (months with activity)",
        value: `On months where you spent something, your average is ₹${avgMonthly.toFixed(
          2
        )} per month.`,
        icon: <Calendar size={32} color="#20c997" />,
      },
      {
        title: "Highest Single Expense",
        value: highestExpenseItem
          ? `Biggest: "${highestExpenseItem.title}" costing ₹${highestExpenseItem.amount.toFixed(
              2
            )}.`
          : "No single expense found.",
        icon: <ArrowUpCircle size={32} color="#dc3545" />,
      },
      {
        title: "Top Spending Category",
        value: topCategoryEntry[0]
          ? `You spent the most on "${topCategoryEntry[0]}" — ₹${topCategoryEntry[1].toFixed(
              2
            )} this year.`
          : "No category data.",
        icon: <PieChart size={32} color="#fd7e14" />,
      },
      {
        title: "Least Spending Category",
        value: leastCategoryEntry[0]
          ? `Least spent: "${leastCategoryEntry[0]}" — only ₹${leastCategoryEntry[1].toFixed(
              2
            )} this year.`
          : "No category data.",
        icon: <ArrowDownCircle size={32} color="#6f42c1" />,
      },
      {
        title: "Month with Highest Spending",
        value: `${formatMonth(highestMonthEntry[0])} was your costliest month (₹${highestMonthEntry[1].toFixed(
          2
        )}).`,
        icon: <GraphUp size={32} color="#17a2b8" />,
      },
      {
        title: "Month with Lowest Spending",
        value: `${formatMonth(lowestMonthEntry[0])} had the lowest spending (₹${lowestMonthEntry[1].toFixed(
          2
        )}).`,
        icon: <Wallet2 size={32} color="#ffc107" />,
      },
      {
        title: "Total Transactions (This Year)",
        value: `You recorded ${expensesThisYear.length} transactions in ${currentYear}.`,
        icon: <ListCheck size={32} color="#6610f2" />,
      },
      {
        title: "Times Salary Exceeded (monthly)",
        value:
          salary > 0
            ? `Your monthly spending crossed your salary in ${salaryExceededCount} month(s) this year.`
            : `Salary not set — set your salary to track exceed counts.`,
        icon: <Award size={32} color="#e83e8c" />,
      },
      {
        title: "Salary Usage — Current Month",
        value: `This month you've used ${salaryUsedPercent} of your salary (₹${currentMonthExpense.toFixed(
          2
        )}).`,
        icon: <Percent size={32} color="#198754" />,
      },
      {
        title: "Estimated Savings — Current Month",
        value: `Estimated money left this month: ${savingsEstimate}.`,
        icon: <PiggyBank size={32} color="#0d6efd" />,
      },
      {
        title: "Top 3 Spending Categories",
        value: top3Categories
          ? `Top categories: ${top3Categories}.`
          : "Not enough category data.",
        icon: <BarChart size={32} color="#fd7e14" />,
      },
    ];
  }, [expenses, salary, currentYear]);

  return (
    <Container className="mt-4 mb-5">
      <h2 className="mb-4 text-start">Expense Insights this Year</h2>
      <Row className="g-4">
        {stats.map((stat, idx) => (
          <Col key={idx} xs={12}>
            <Card
              className="h-100 p-4 shadow-sm"
              style={{
                borderRadius: "15px",
                background: "#ffffff",
                color: "#212529",
                transition: "all 0.3s ease",
              }}
            >
              <div className="d-flex align-items-center mb-3 gap-3">
                <div>{stat.icon}</div>
                <h5 className="mb-0" style={{ color: "#343a40" }}>
                  {stat.title}
                </h5>
              </div>
              <p style={{ color: "#495057", fontWeight: "500" }}>
                {stat.value}
              </p>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Insights;
