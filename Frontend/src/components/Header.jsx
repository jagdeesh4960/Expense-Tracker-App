// src/components/Header.jsx
import React, { useState, useEffect, forwardRef, useRef } from "react";
import { Navbar, Dropdown, Form, Button, Card } from "react-bootstrap";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Pencil,
  Key,
  LogOut,
  Save,
  X,
  Menu,
  Home,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCurrentUserThunk,
  updateNameThunk,
  updatePasswordThunk,
} from "../features/userThunks";
import {
  selectUser,
  selectAuthLoading,
  clearMessage,
  clearError,
} from "../features/userSlice";
import { logoutUserThunk } from "../features/authThunks";
import { selectIsAuthenticated } from "../features/authSlice";
import { m } from "framer-motion";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const loading = useSelector(selectAuthLoading);

  const [editName, setEditName] = useState(false);
  const [newName, setNewName] = useState("");
  const [showPasswordUpdate, setShowPasswordUpdate] = useState(false);
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const [menuOpen, setMenuOpen] = useState(false);

  const menuRef = useRef();

  useEffect(() => {
    if (isAuthenticated) dispatch(fetchCurrentUserThunk());
  }, [dispatch, isAuthenticated]);

  useEffect(() => {
    if (user?.name) setNewName(user.name);
  }, [user]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  const initials = user?.name
    ? user.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
    : "U";

  const handleNameSave = async () => {
    try {
      await dispatch(updateNameThunk({ name: newName })).unwrap();
      await dispatch(fetchCurrentUserThunk());
      setEditName(false);
      setTimeout(() => {
        dispatch(clearMessage());
        dispatch(clearError());
      }, 3000);
    } catch (err) {
      console.error("Update name failed:", err);
    }
  };

  const handlePasswordUpdate = async () => {
    try {
      await dispatch(
        updatePasswordThunk({ currentPassword: oldPass, newPassword: newPass })
      ).unwrap();
      setPasswordError("");
      setPasswordSuccess("Password updated successfully ✅");
      setOldPass("");
      setNewPass("");
      setShowPasswordUpdate(false);
      setTimeout(() => {
        setPasswordError("");
        setPasswordSuccess("");
        dispatch(clearMessage());
        dispatch(clearError());
      }, 3000);
    } catch (err) {
      setPasswordError(err || "Old password is incorrect ❌");
      setPasswordSuccess("");
      setTimeout(() => {
        setPasswordError("");
        dispatch(clearError());
      }, 3000);
    }
  };

  const handleLogout = async () => {
    try {
      await dispatch(logoutUserThunk()).unwrap();
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const CustomToggle = forwardRef(({ children, onClick }, ref) => (
    <div
      ref={ref}
      onClick={(e) => {
        e.preventDefault();
        onClick(e);
      }}
      style={{
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        backgroundColor: "#0056b3",
        color: "white",
        fontWeight: "bold",
        fontSize: "0.9rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
      }}
    >
      {children}
    </div>
  ));

  // 🚫 Don't show header on these routes
  if (
    location.pathname.startsWith("/verify-email") ||
    location.pathname.startsWith("/verify-notice") ||
    location.pathname === "/forgot-password" ||
    location.pathname.startsWith("/reset-password") ||
    location.pathname.startsWith("/splash")


  ) {
    return null;
  }

  // Filtered Mobile sidebar menu items
  const menuItems = [
    { to: "/", title: "Dashboard" },
    { to: "/yesterday-expenses", title: "Yesterday Expenses" },
    { to: "/last-week-expenses", title: "Last Week Expenses" },
    { to: "/last-month-expenses", title: "Last Month Expenses" },
    { to: "/expenses", title: "Total Expenses" },
    { to: "/insights", title: "Insights & Facts" },
    { to: "/ai-suggestions", title: "AI Suggestions" },
    { to: "/how-to-use", title: "How To Use" },
  ];

  return (
    <Navbar
      fixed="top"
      style={{
        backgroundColor: "#007bff",
        padding: "0.6rem 1.5rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        zIndex: 1000,
        transition: "all 0.3s ease",
        height: isMobile ? "56px" : "64px",
      }}
    >
      {/* Left Section */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        {isMobile ? (
          <div className="d-flex align-items-center">
            {
              isAuthenticated && (
                <Menu
                  size={22}
                  style={{ cursor: "pointer", color: "white" }}
                  onClick={() => setMenuOpen(!menuOpen)}
                />
              )
            }
            <Navbar.Brand
              as={Link}
              to="/"
              style={{
                color: "white",
                fontWeight: "bold",
                fontSize: isAuthenticated ? "5vw" : "6vw",
                marginLeft: "18vw",
                alignItems: "center",
                opacity: menuOpen ? 0 : 1,

              }}
            >
              Expense Tracker
            </Navbar.Brand>
          </div>
        ) : (
          <>
            <Home
              size={22}
              style={{ cursor: "pointer", color: "white" }}
              onClick={() => navigate("/")}
            />
            <Navbar.Brand
              as={Link}
              to="/"
              style={{
                color: "white",
                fontWeight: "bold",
                fontSize: "1.25rem",
                marginLeft: "0.25rem",

              }}
            >
              Expense Tracker
            </Navbar.Brand>
          </>
        )}
      </div>

      {/* Right Section */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        {location.pathname !== "/" &&
          location.pathname !== "/login" &&
          location.pathname !== "/register" && (
            <Button
              variant="outline-light"
              size="sm"
              onClick={() => navigate(-1)}
              style={{
                borderRadius: "20px",
                padding: "4px 12px",
                fontWeight: "500",
                boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
              }}
            >
              Back
            </Button>
          )}

        {isAuthenticated && user && location.pathname === "/" && (
          <Dropdown align="end">
            <Dropdown.Toggle as={CustomToggle}>{initials}</Dropdown.Toggle>
            <Dropdown.Menu
              style={{
                minWidth: "260px",
                padding: "1rem",
                borderRadius: "12px",
              }}
            >
              {/* Profile & Password UI (same as before) */}

              <Card body style={{ border: "none", padding: "0", }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",

                  }}
                >
                  {editName ? (
                    <Form.Control
                      type="text"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      size="sm"
                      autoFocus
                      style={{ marginRight: "0.5rem" }}
                    />
                  ) : (
                    <h6 style={{ margin: 0 }}>{user.name}</h6>
                  )}
                  {editName ? (
                    <>
                      <Button variant="link" size="sm" onClick={handleNameSave}>
                        <Save size={18} />
                      </Button>
                      <Button
                        variant="link"
                        size="sm"
                        onClick={() => setEditName(false)}
                      >
                        <X size={18} />
                      </Button>
                    </>
                  ) : (
                    <Button
                      variant="link"
                      size="sm"
                      onClick={() => setEditName(true)}
                    >
                      <Pencil size={18} />
                    </Button>
                  )}
                </div>

                <p
                  style={{ fontSize: "0.85rem", color: "gray", margin: "4px 0" }}
                >
                  {user.email}
                </p>

                {/* {showPasswordUpdate ? (
                  <div style={{ marginTop: "0.8rem" }}>
                    <Form.Control
                      type="password"
                      placeholder="Old password"
                      size="sm"
                      className="mb-2"
                      value={oldPass}
                      onChange={(e) => setOldPass(e.target.value)}
                    />
                    <Form.Control
                      type="password"
                      placeholder="New password"
                      size="sm"
                      className="mb-2"
                      value={newPass}
                      onChange={(e) => setNewPass(e.target.value)}
                    />
                    {passwordError && (
                      <p style={{ color: "red", fontSize: "0.8rem" }}>
                        {passwordError}
                      </p>
                    )}
                    {passwordSuccess && (
                      <p style={{ color: "green", fontSize: "0.8rem" }}>
                        {passwordSuccess}
                      </p>
                    )}


                      </div>} */}

                {user.provider !== "google" && (
                  showPasswordUpdate ? (
                    <div style={{ marginTop: "0.8rem" }}>
                      <Form.Control
                        type="password"
                        placeholder="Old password"
                        size="sm"
                        className="mb-2"
                        value={oldPass}
                        onChange={(e) => setOldPass(e.target.value)}
                      />
                      <Form.Control
                        type="password"
                        placeholder="New password"
                        size="sm"
                        className="mb-2"
                        value={newPass}
                        onChange={(e) => setNewPass(e.target.value)}
                      />
                      {passwordError && (
                        <p style={{ color: "red", fontSize: "0.8rem" }}>{passwordError}</p>
                      )}
                      {passwordSuccess && (
                        <p style={{ color: "green", fontSize: "0.8rem" }}>{passwordSuccess}</p>
                      )}

                      <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.8rem" }}>
                        <Button variant="success" size="sm" onClick={handlePasswordUpdate}>
                          Save
                        </Button>
                        <Button
                          variant="outline-secondary"
                          size="sm"
                          onClick={() => setShowPasswordUpdate(false)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      variant="link"
                      size="sm"
                      className="mt-2"
                      onClick={() => setShowPasswordUpdate(true)}
                    >
                      <Key size={18} /> Update Password
                    </Button>
                  )
                )}




                <Button
                  variant="link"
                  size="sm"
                  className="mt-3 text-danger"
                  onClick={handleLogout}
                >
                  <LogOut size={18} /> Logout
                </Button>
              </Card>
            </Dropdown.Menu>
          </Dropdown>
        )}
      </div>

      {/* Mobile Sidebar Menu */}
      {isMobile && (
        <div
          ref={menuRef}
          style={{
            position: "fixed",
            top: 0,
            left: menuOpen ? 0 : "-250px",
            width: "220px",
            height: "70vh",
            backgroundColor: "#007bff",
            padding: "1rem",
            color: "white",
            transition: "left 0.3s ease",
            zIndex: 1100,
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            borderRadius: "0 0 12px 0",
          }}
        >
          {/* Header with Dashboard & Close */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1rem",
            }}
          >
            <h5
              style={{ margin: 0, cursor: "pointer" }}
              onClick={() => {
                navigate("/");
                setMenuOpen(false);
              }}
            >
              Dashboard
            </h5>
            <X
              size={22}
              style={{ cursor: "pointer" }}
              onClick={() => setMenuOpen(false)}
            />
          </div>

          {menuItems.slice(1).map((item, idx) => (
            <Button
              key={idx}
              variant="link"
              onClick={() => {
                navigate(item.to);
                setMenuOpen(false);
              }}
              style={{
                color: "white",
                textAlign: "left",
                fontSize: "1rem",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
              }}
            >
              {item.title}
            </Button>
          ))}
        </div>
      )}
    </Navbar>
  );
};

export default Header;







