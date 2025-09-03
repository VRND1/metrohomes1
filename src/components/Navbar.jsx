import React, { useState, useRef, useEffect } from "react";
import "./Navbar.css";
import {
  FaUser,
  FaChevronDown,
  FaSignOutAlt,
  FaHome,
  FaShoppingCart,
  FaStore,
  FaPlus,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../contexts/AuthContext";
import AddListing from "./AddListing";

const Navbar = () => {
  const navigate = useNavigate();
  const { currentUser, userRole, signout } = useAuth();

  // Global UI state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Dropdowns
  const [isPropsOpen, setIsPropsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  // Modal
  const [showAddListing, setShowAddListing] = useState(false);

  // Viewport tracking (authoritative toggle to prevent duplicates)
  const [isDesktopView, setIsDesktopView] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 1024px)").matches
      : true
  );

  // Refs
  const propsRef = useRef(null);
  const servicesRef = useRef(null);
  const userRef = useRef(null);

  // Close on outside click / touch / Esc
  useEffect(() => {
    const onDocClick = (e) => {
      if (propsRef.current && !propsRef.current.contains(e.target))
        setIsPropsOpen(false);
      if (servicesRef.current && !servicesRef.current.contains(e.target))
        setIsServicesOpen(false);
      if (userRef.current && !userRef.current.contains(e.target))
        setIsUserDropdownOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setIsPropsOpen(false);
        setIsServicesOpen(false);
        setIsUserDropdownOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("touchstart", onDocClick, { passive: true });
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("touchstart", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Track viewport changes (and close mobile menu when growing to desktop)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const handler = (e) => {
      setIsDesktopView(e.matches);
      if (e.matches) setIsMobileMenuOpen(false);
    };
    setIsDesktopView(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const goTo = (path) => {
    setIsPropsOpen(false);
    setIsServicesOpen(false);
    setIsUserDropdownOpen(false);
    setIsMobileMenuOpen(false);
    navigate(path);
  };

  const handleSignOut = async () => {
    try {
      await signout();
      setIsUserDropdownOpen(false);
      setIsMobileMenuOpen(false);
      navigate("/");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const handleAddListing = () => setShowAddListing(true);
  const handleSaveListing = (listingData) => {
    console.log("New listing saved:", listingData);
    alert("Property listing added successfully!");
    setShowAddListing(false);
  };
  const handleCloseAddListing = () => setShowAddListing(false);

  const isDesktop = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(min-width: 1024px)").matches;

  return (
    <header className="site-header">
      <nav className="main-nav" aria-label="Primary">
        {/* Left: Brand */}
        <button
          className="logo"
          onClick={() => goTo("/")}
          aria-label="Go to Metro Homes home"
        >
          <span className="logo-icon">🏠</span>
          <span className="logo-text">
            <span className="logo-title">Metro</span>
            <span className="logo-subtitle">Homes</span>
          </span>
        </button>

        {/* Right side (grid column 3): hamburger + (desktop) auth */}
        <div className="nav-right">
          {/* Hamburger visible on mobile */}
          <button
            className="hamburger"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-controls="primary-navigation"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((s) => !s)}
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>

          {/* DESKTOP-ONLY auth area (sits on the right of row 1) */}
          {isDesktopView && (
            <div className="auth-area">
              {currentUser ? (
                <div
                  ref={userRef}
                  className={`user-dropdown ${isUserDropdownOpen ? "open" : ""}`}
                  onMouseEnter={() => {
                    if (isDesktop()) setIsUserDropdownOpen(true);
                  }}
                  onMouseLeave={() => {
                    if (isDesktop()) setIsUserDropdownOpen(false);
                  }}
                >
                  <button
                    type="button"
                    className="user-toggle"
                    aria-haspopup="menu"
                    aria-expanded={isUserDropdownOpen}
                    onClick={(e) => {
                      e.preventDefault();
                      setIsUserDropdownOpen((s) => !s);
                    }}
                  >
                    <FaUser className="user-icon" />
                    <span className="user-name">
                      {currentUser.displayName || currentUser.email}
                    </span>
                    <FaChevronDown
                      className="user-dropdown-arrow"
                      style={{
                        transform: isUserDropdownOpen
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                      }}
                    />
                  </button>

                  <ul className="user-menu" role="menu">
                    <li role="menuitem">
                      <button className="link-like" onClick={() => goTo("/profile")}>
                        <FaUser className="menu-icon" />
                        Profile
                      </button>
                    </li>

                    {userRole === "admin" && (
                      <li role="menuitem">
                        <button
                          className="link-like"
                          onClick={() => goTo("/admin-dashboard")}
                        >
                          <FaHome className="menu-icon" />
                          Admin Dashboard
                        </button>
                      </li>
                    )}
                    {userRole === "buyer" && (
                      <li role="menuitem">
                        <button
                          className="link-like"
                          onClick={() => goTo("/buyer-dashboard")}
                        >
                          <FaShoppingCart className="menu-icon" />
                          Buyer Dashboard
                        </button>
                      </li>
                    )}
                    {userRole === "seller" && (
                      <li role="menuitem">
                        <button
                          className="link-like"
                          onClick={() => goTo("/seller-dashboard")}
                        >
                          <FaStore className="menu-icon" />
                          Seller Dashboard
                        </button>
                      </li>
                    )}

                    <li role="menuitem">
                      <button className="link-like" onClick={handleSignOut}>
                        <FaSignOutAlt className="menu-icon" />
                        Sign Out
                      </button>
                    </li>
                  </ul>
                </div>
              ) : (
                <div className="auth-buttons">
                  <button className="signup-btn" onClick={() => goTo("/signup")}>
                    Sign Up
                  </button>
                  <button className="login-btn" onClick={() => goTo("/login")}>
                    <FaUser className="login-icon" /> Login
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Primary navigation links (grid row 2 on mobile; middle column on desktop) */}
        <ul
          id="primary-navigation"
          className={`nav-links ${isMobileMenuOpen ? "open" : ""}`}
        >
          <li>
            <button className="link-like" onClick={() => goTo("/buy")}>
              Buy
            </button>
          </li>
          <li>
            <button className="link-like" onClick={() => goTo("/rent")}>
              Rent
            </button>
          </li>
          <li>
            <button className="link-like" onClick={() => goTo("/sell")}>
              Sell
            </button>
          </li>

          {/* PROPERTIES dropdown */}
          <li
            ref={propsRef}
            className={`dropdown ${isPropsOpen ? "open" : ""}`}
            onMouseEnter={() => {
              if (isDesktop()) setIsPropsOpen(true);
            }}
            onMouseLeave={() => {
              if (isDesktop()) setIsPropsOpen(false);
            }}
          >
            <button
              type="button"
              className="dropdown-toggle"
              aria-haspopup="menu"
              aria-expanded={isPropsOpen}
              onClick={(e) => {
                e.preventDefault();
                setIsPropsOpen((s) => !s);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsPropsOpen((s) => !s);
                }
              }}
            >
              Properties
              <FaChevronDown
                className="nav-dropdown-arrow"
                style={{
                  transform: isPropsOpen ? "rotate(180deg)" : "rotate(0deg)",
                }}
                aria-hidden="true"
              />
            </button>

            <ul className="dropdown-menu" role="menu">
              <li role="menuitem">
                <button className="link-like" onClick={() => goTo("/independent-villas")}>
                  Independent Villas
                </button>
              </li>
              <li role="menuitem">
                <button className="link-like" onClick={() => goTo("/commercial")}>
                  Commercial
                </button>
              </li>
              <li role="menuitem">
                <button className="link-like" onClick={() => goTo("/residential")}>
                  Residential
                </button>
              </li>
              <li role="menuitem">
                <button className="link-like" onClick={() => goTo("/gated-community")}>
                  Gated Community
                </button>
              </li>
            </ul>
          </li>

          {/* FINANCIAL SERVICES (regular link) */}
          <li>
            <button
              type="button"
              className="dropdown-toggle link-like"
              onClick={() => goTo("/financial-services")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  goTo("/financial-services");
                }
              }}
            >
              Financial Services
              <FaChevronDown className="nav-dropdown-arrow disabled" aria-hidden="true" />
            </button>
          </li>

          {/* SERVICES dropdown */}
          <li
            ref={servicesRef}
            className={`dropdown ${isServicesOpen ? "open" : ""}`}
            onMouseEnter={() => {
              if (isDesktop()) setIsServicesOpen(true);
            }}
            onMouseLeave={() => {
              if (isDesktop()) setIsServicesOpen(false);
            }}
          >
            <button
              type="button"
              className="dropdown-toggle"
              aria-haspopup="menu"
              aria-expanded={isServicesOpen}
              onClick={(e) => {
                e.preventDefault();
                setIsServicesOpen((s) => !s);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setIsServicesOpen((s) => !s);
                }
              }}
            >
              Services
              <FaChevronDown
                className="nav-dropdown-arrow"
                style={{
                  transform: isServicesOpen ? "rotate(180deg)" : "rotate(0deg)",
                }}
                aria-hidden="true"
              />
            </button>

            <ul className="dropdown-menu" role="menu">
              <li role="menuitem">
                <button className="link-like" onClick={() => goTo("/electricity-packages")}>
                  Electricity Packages
                </button>
              </li>
              <li role="menuitem">
                <button className="link-like" onClick={() => goTo("/professional-movers")}>
                  Professional Movers
                </button>
              </li>
            </ul>
          </li>

          {/* Add Listing */}
          <li className="add-listing-nav-item">
            <button className="add-listing-btn" onClick={handleAddListing}>
              <FaPlus className="add-icon" />
              Add Listing
            </button>
          </li>

          {/* MOBILE-ONLY auth inside menu (only when not desktop) */}
          {!isDesktopView && !currentUser && (
            <li className="auth-links" role="none">
              <button className="signup-btn" onClick={() => goTo("/signup")}>
                Sign Up
              </button>
              <button className="login-btn" onClick={() => goTo("/login")}>
                <FaUser className="login-icon" /> Login
              </button>
            </li>
          )}

          {/* MOBILE-ONLY quick user links (if logged in) */}
          {!isDesktopView && currentUser && (
            <li className="user-links" role="none">
              <button className="link-like" onClick={() => goTo("/profile")}>
                <FaUser className="menu-icon" /> Profile
              </button>
              {userRole === "admin" && (
                <button className="link-like" onClick={() => goTo("/admin-dashboard")}>
                  <FaHome className="menu-icon" /> Admin Dashboard
                </button>
              )}
              {userRole === "buyer" && (
                <button className="link-like" onClick={() => goTo("/buyer-dashboard")}>
                  <FaShoppingCart className="menu-icon" /> Buyer Dashboard
                </button>
              )}
              {userRole === "seller" && (
                <button className="link-like" onClick={() => goTo("/seller-dashboard")}>
                  <FaStore className="menu-icon" /> Seller Dashboard
                </button>
              )}
              <button className="link-like" onClick={handleSignOut}>
                <FaSignOutAlt className="menu-icon" /> Sign Out
              </button>
            </li>
          )}
        </ul>
      </nav>

      {/* Add Listing Modal */}
      {showAddListing && (
        <AddListing onClose={handleCloseAddListing} onSave={handleSaveListing} />
      )}
    </header>
  );
};

export default Navbar;
