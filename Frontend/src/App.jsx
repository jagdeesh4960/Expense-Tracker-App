// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import { Card } from "react-bootstrap";
import { BarChart, List, InfoCircle, Robot, PieChart, PlusCircle } from "react-bootstrap-icons";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useRef, useState } from "react";

import { motion } from "framer-motion";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Header from "./components/Header";
import SalaryInput from "./components/SalaryInput";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseSummary from "./components/ExpenseSummary";

// Pages
import YesterdayExpenses from "./pages/YesterdayExpenses";
import LastWeekExpenses from "./pages/LastWeekExpenses";
import LastMonthExpenses from "./pages/LastMonthExpenses";
import TodayExpenses from "./pages/TodayExpenses";
import AllExpenses from "./pages/AllExpenses";
import Visualization from "./pages/VisualizeExpenses";
import Login from "./pages/Login";
import Register from "./pages/Register";
import HowToUse from "./pages/HowToUse";
import AISuggestions from "./pages/AISuggestions";
import Insights from "./pages/Insights";
import OAuthSuccess from "./pages/OAuthSuccess";
import ResetPassword from "./pages/ResetPassword";
import ForgotPassword from "./pages/ForgotPassword";
// import VerifyEmail from "./pages/VerifyEmail";
// import VerifyNotice from "./pages/VerifyNotice";
import AddExpense from "./pages/AddExpense";
import ScrollToTop from "./components/ScrollToTop";
import ExpenseSummaryPage from "./pages/ExpenseSummaryPage";

// Redux
import { selectIsAuthenticated } from "./features/authSlice";
import { fetchCurrentUserThunk } from "./features/userThunks";
import SplashWrapper from "./pages/SplashWrapper";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector(selectIsAuthenticated);

  const scrollRef = useRef(null);

  const [isMobile, setIsMobile] = useState(null);

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchCurrentUserThunk());
    }
  }, [dispatch, isLoggedIn]);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  useEffect(() => {
    if (!scrollRef.current) return;
    gsap.fromTo(
      scrollRef.current.querySelectorAll(".scroll-animate"),
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        scrollTrigger: {
          trigger: scrollRef.current,
          start: "top 80%",
          end: "bottom 20%",
          scrub: 1,
        },
      }
    );
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  if (isMobile === null) {
    return null;
  }

  return (
    <Router>
       <Header />
      <ScrollToTop scrollRef={scrollRef} />
      <div
        ref={scrollRef}
        style={{
          paddingTop: "50px",
          height: "100%",
          overflowY: "auto",
        }}
      >
        <Routes>
          <Route
            path="/"
            element={
              isLoggedIn ? (
                <div className="container-fluid h-100 ">
                  {isMobile ? (
                    // Mobile layout
                    <div className="mt-4" style={{ paddingLeft: "1rem", paddingRight: "1rem" }}>
                      <SalaryInput />

                      {/* New Container with 4 buttons only for Mobile */}
                      <div
                        className="d-grid gap-4 mt-4 mb-4 scroll-animate"
                        style={{
                          gridTemplateColumns: "repeat(2, 1fr)",
                          display: "grid",
                        }}
                      >
                        <Card
                          as={Link}
                          to="/add-expense"
                          className="text-decoration-none p-3 d-flex flex-column align-items-center justify-content-center"
                          style={{
                            background: "#007bff",
                            color: "white",
                            borderRadius: "8px",
                            cursor: "pointer",
                          }}
                        >
                          <PlusCircle size={24} className="mb-4" />
                          <h6 className="mb-2">Add Expense</h6>
                        </Card>

                        <Card
                          as={Link}
                          to="/today-expenses"
                          className="text-decoration-none p-3 d-flex flex-column align-items-center justify-content-center"
                          style={{
                            background: "#198754",
                            color: "white",
                            borderRadius: "8px",
                            cursor: "pointer",
                          }}
                        >
                          <List size={24} className="mb-4" />
                          <h6 className="mb-2">Today Expenses</h6>
                        </Card>

                        <Card
                          as={Link}
                          to="/expenses"
                          className="text-decoration-none p-3 d-flex flex-column align-items-center justify-content-center"
                          style={{
                            background: "#20c997",
                            color: "white",
                            borderRadius: "8px",
                            cursor: "pointer",
                          }}
                        >
                          <List size={24} className="mb-4" />
                          <h6 className="mb-2">Manage Expenses</h6>
                        </Card>

                        <Card
                          as={Link}
                          to="/visualization"
                          className="text-decoration-none p-3 d-flex flex-column align-items-center justify-content-center"
                          style={{
                            background: "#6f42c1",
                            color: "white",
                            borderRadius: "8px",
                            cursor: "pointer",
                          }}
                        >
                          <BarChart size={24} className="mb-4" />
                          <h6 className="mb-2">Visualize</h6>
                        </Card>
                      </div>
                      <ExpenseSummary />
                    </div>
                  ) : (
                    // Desktop layout
                    <div className="row h-100 mb-4 mt-2">
                      {/* Left Side */}
                      <div className="col-lg-4 d-flex flex-column gap-3 p-3" style={{ height: "100%", overflowY: "auto" }}>
                        <div className="scroll-animate">
                          <h5>Set your Budget</h5>
                          <SalaryInput />
                        </div>

                        <div className="scroll-animate">
                          <h5>Add new expense</h5>
                          <ExpenseForm />
                        </div>
                      </div>

                      {/* Right Side */}
                      <div className="col-lg-8 p-3 d-flex flex-column" style={{ height: "100%" }}>
                        <div className="scroll-animate mb-3 mt-4">
                          <ExpenseSummary />
                        </div>
                      </div>

                      {/* Full Width 9 Buttons for Desktop Only */}
                      <div
                        className="d-none d-lg-grid scroll-animate mt-2"
                        style={{
                          position: "relative",
                          gridTemplateColumns: "repeat(3, 1fr)",
                          gridTemplateRows: "repeat(3, 30vh)",
                          gap: "6vh 2vw",
                          width: "100vw",
                          padding: "0 1rem",
                          marginTop: "02rem",
                          display: "grid",
                        }}
                      >
                        {[
                          { to: "/expenses", icon: <List size={28} />, title: "Manage Expense", color: "#007bff" },
                          { to: "/visualization", icon: <BarChart size={28} />, title: "Visualize your Expenses", color: "#20c997" },
                          { to: "/today-expenses", icon: <List size={28} />, title: "Today Expenses", color: "#198754" },
                          { to: "/yesterday-expenses", icon: <List size={28} />, title: "Yesterday Expenses", color: "#0dcaf0" },
                          { to: "/last-week-expenses", icon: <BarChart size={28} />, title: "Last Week Expenses", color: "#6f42c1" },
                          { to: "/last-month-expenses", icon: <PieChart size={28} />, title: "Last Month Expenses", color: "#dc3545" },
                          { to: "/insights", icon: <PieChart size={28} />, title: "Insights & Facts", color: "#6f42c1" },
                          { to: "/ai-suggestions", icon: <Robot size={28} />, title: "AI Suggestions", color: "#fd7e14" },
                          { to: "/how-to-use", icon: <InfoCircle size={28} />, title: "How To Use", color: "#6610f2" },
                        ].map((btn, i) => (
                          <motion.div key={i} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Card
                              as={Link}
                              to={btn.to}
                              className="text-decoration-none p-3 d-flex flex-column align-items-center justify-content-center"
                              style={{
                                background: btn.color,
                                color: "white",
                                borderRadius: "8px",
                                cursor: "pointer",
                                width: "100%",
                                height: "100%",
                              }}
                            >
                              <div className="mb-2">{btn.icon}</div>
                              <h5 className="mb-0">{btn.title}</h5>
                            </Card>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* Routes */}
          <Route path="/yesterday-expenses" element={isLoggedIn ? <YesterdayExpenses /> : <Navigate to="/login" />} />
          <Route path="/last-week-expenses" element={isLoggedIn ? <LastWeekExpenses /> : <Navigate to="/login" />} />
          <Route path="/last-month-expenses" element={isLoggedIn ? <LastMonthExpenses /> : <Navigate to="/login" />} />
          <Route path="/today-expenses" element={isLoggedIn ? <TodayExpenses /> : <Navigate to="/login" />} />
          <Route path="/expenses" element={isLoggedIn ? <AllExpenses /> : <Navigate to="/login" />} />
          <Route path="/add-expense" element={isLoggedIn ? <AddExpense /> : <Navigate to="/login" />} />
          <Route path="/expense-summary" element={isLoggedIn ? <ExpenseSummaryPage /> : <Navigate to="/login" />} />
          <Route path="/visualization" element={isLoggedIn ? <Visualization /> : <Navigate to="/login" />} />
          <Route path="/how-to-use" element={isLoggedIn ? <HowToUse /> : <Navigate to="/login" />} />
          <Route path="/ai-suggestions" element={isLoggedIn ? <AISuggestions /> : <Navigate to="/login" />} />
          <Route path="/insights" element={isLoggedIn ? <Insights /> : <Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/oauth-success" element={<OAuthSuccess />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          {/* <Route path="/verify-email/:token" element={<VerifyEmail />} /> */}
          {/* <Route path="/verify-notice" element={<VerifyNotice />} /> */}
          <Route path="/splash" element={<SplashWrapper />} />

        </Routes>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
    </Router>
  );
}

export default App;
