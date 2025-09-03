import React, { useState, useRef, useEffect } from "react";
import "../styles/Sidebar.css";
import { FaChevronDown } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";

const Sidebar = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [openDropdown, setOpenDropdown] = useState(null);
  const sidebarRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscapeKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscapeKey);
    };
  }, []);

  const toggleDropdown = (dropdownName) => {
    console.log('Toggling dropdown:', dropdownName, 'Current:', openDropdown); // Debug log
    setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
  };

  const handleNavigation = (path) => {
    setOpenDropdown(null);
    navigate(path);
  };

  const handleButtonClick = (dropdownName, event) => {
    event.preventDefault();
    event.stopPropagation();
    console.log('Button clicked:', dropdownName); // Debug log
    toggleDropdown(dropdownName);
  };

  const handleItemClick = (path, event) => {
    event.preventDefault();
    event.stopPropagation();
    handleNavigation(path);
  };

  const handleKeyDown = (dropdownName, event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleDropdown(dropdownName);
    }
  };

  return (
    <div className="sidebar" ref={sidebarRef}>
      {/* Properties Dropdown */}
      <div className="sidebar-item">
        <div 
          className="sidebar-button"
          onClick={(e) => handleButtonClick('properties', e)}
          onKeyDown={(e) => handleKeyDown('properties', e)}
          tabIndex={0}
          role="button"
          aria-expanded={openDropdown === 'properties'}
          aria-haspopup="true"
        >
          <span>{t('properties')}</span>
          <FaChevronDown 
            className={`dropdown-icon ${openDropdown === 'properties' ? 'rotated' : ''}`} 
            aria-hidden="true"
          />
        </div>
        {openDropdown === 'properties' && (
          <div className="dropdown-menu" role="menu">
            <div 
              className="dropdown-item" 
              onClick={(e) => handleItemClick('/independent-villas', e)}
              onKeyDown={(e) => e.key === 'Enter' && handleItemClick('/independent-villas', e)}
              tabIndex={0}
              role="menuitem"
            >
              {t('independentVillas')}
            </div>
            <div 
              className="dropdown-item" 
              onClick={(e) => handleItemClick('/commercial', e)}
              onKeyDown={(e) => e.key === 'Enter' && handleItemClick('/commercial', e)}
              tabIndex={0}
              role="menuitem"
            >
              {t('commercial')}
            </div>
            <div 
              className="dropdown-item" 
              onClick={(e) => handleItemClick('/residential', e)}
              onKeyDown={(e) => e.key === 'Enter' && handleItemClick('/residential', e)}
              tabIndex={0}
              role="menuitem"
            >
              {t('residential')}
            </div>
            <div 
              className="dropdown-item" 
              onClick={(e) => handleItemClick('/gated-community', e)}
              onKeyDown={(e) => e.key === 'Enter' && handleItemClick('/gated-community', e)}
              tabIndex={0}
              role="menuitem"
            >
              {t('gatedCommunity')}
            </div>
          </div>
        )}
      </div>

      {/* Home Loans Dropdown */}
      <div className="sidebar-item">
        <div 
          className="sidebar-button"
          onClick={(e) => handleButtonClick('loans', e)}
          onKeyDown={(e) => handleKeyDown('loans', e)}
          tabIndex={0}
          role="button"
          aria-expanded={openDropdown === 'loans'}
          aria-haspopup="true"
        >
          <span>Home Loans</span>
          <FaChevronDown 
            className={`dropdown-icon ${openDropdown === 'loans' ? 'rotated' : ''}`} 
            aria-hidden="true"
          />
        </div>
        {openDropdown === 'loans' && (
          <div className="dropdown-menu" role="menu">
            <div 
              className="dropdown-item" 
              onClick={(e) => handleItemClick('/home-loans/personal', e)}
              onKeyDown={(e) => e.key === 'Enter' && handleItemClick('/home-loans/personal', e)}
              tabIndex={0}
              role="menuitem"
            >
              Personal Home Loans
            </div>
            <div 
              className="dropdown-item" 
              onClick={(e) => handleItemClick('/home-loans/business', e)}
              onKeyDown={(e) => e.key === 'Enter' && handleItemClick('/home-loans/business', e)}
              tabIndex={0}
              role="menuitem"
            >
              Business Home Loans
            </div>
            <div 
              className="dropdown-item" 
              onClick={(e) => handleItemClick('/home-loans/construction', e)}
              onKeyDown={(e) => e.key === 'Enter' && handleItemClick('/home-loans/construction', e)}
              tabIndex={0}
              role="menuitem"
            >
              Construction Loans
            </div>
            <div 
              className="dropdown-item" 
              onClick={(e) => handleItemClick('/home-loans/refinance', e)}
              onKeyDown={(e) => e.key === 'Enter' && handleItemClick('/home-loans/refinance', e)}
              tabIndex={0}
              role="menuitem"
            >
              Refinance Loans
            </div>
          </div>
        )}
      </div>

      {/* Home Interiors Dropdown */}
      <div className="sidebar-item">
        <div 
          className="sidebar-button"
          onClick={(e) => handleButtonClick('interiors', e)}
          onKeyDown={(e) => handleKeyDown('interiors', e)}
          tabIndex={0}
          role="button"
          aria-expanded={openDropdown === 'interiors'}
          aria-haspopup="true"
        >
          <span>Home Interiors</span>
          <FaChevronDown 
            className={`dropdown-icon ${openDropdown === 'interiors' ? 'rotated' : ''}`} 
            aria-hidden="true"
          />
        </div>
        {openDropdown === 'interiors' && (
          <div className="dropdown-menu" role="menu">
            <div 
              className="dropdown-item" 
              onClick={(e) => handleItemClick('/interiors/design', e)}
              onKeyDown={(e) => e.key === 'Enter' && handleItemClick('/interiors/design', e)}
              tabIndex={0}
              role="menuitem"
            >
              Interior Design
            </div>
            <div 
              className="dropdown-item" 
              onClick={(e) => handleItemClick('/interiors/renovation', e)}
              onKeyDown={(e) => e.key === 'Enter' && handleItemClick('/interiors/renovation', e)}
              tabIndex={0}
              role="menuitem"
            >
              Renovation Services
            </div>
            <div 
              className="dropdown-item" 
              onClick={(e) => handleItemClick('/interiors/furniture', e)}
              onKeyDown={(e) => e.key === 'Enter' && handleItemClick('/interiors/furniture', e)}
              tabIndex={0}
              role="menuitem"
            >
              Furniture & Decor
            </div>
            <div 
              className="dropdown-item" 
              onClick={(e) => handleItemClick('/interiors/consultation', e)}
              onKeyDown={(e) => e.key === 'Enter' && handleItemClick('/interiors/consultation', e)}
              tabIndex={0}
              role="menuitem"
            >
              Free Consultation
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
