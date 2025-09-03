import React, { createContext, useContext, useState, useEffect } from 'react';

// Translation data
const translations = {
  en: {
    // Top bar
    emailUs: "Email us at :",
    exampleEmail: "example@mail.com",
    phoneNumber: "123-4567 890",
    
    // Logo
    logoTitle: "Metro",
    logoSubtitle: "Homes",
    
    // Navigation
    buy: "BUY",
    rent: "RENT",
    sell: "SELL",
    properties: "PROPERTIES",
    financialServices: "FINANCIAL SERVICES",
    gallery: "GALLERY",
    blog: "BLOG",
    contactUs: "CONTACT US",
    
    // Properties dropdown
    independentVillas: "Independent Villas",
    commercial: "Commercial",
    residential: "Residential",
    gatedCommunity: "Gated Community",
    
    // Buttons
    addListing: "Add Listing",
    login: "Login",
    
    // Language names
    english: "English",
    hindi: "हिंदी",
    telugu: "తెలుగు"
  },
  
  hi: {
    // Top bar
    emailUs: "हमें ईमेल करें :",
    exampleEmail: "example@mail.com",
    phoneNumber: "123-4567 890",
    
    // Logo
    logoTitle: "मेट्रो",
    logoSubtitle: "होम्स",
    
    // Navigation
    buy: "खरीदें",
    rent: "किराया",
    sell: "बेचें",
    properties: "संपत्तियां",
    financialServices: "वित्तीय सेवाएं",
    gallery: "गैलरी",
    blog: "ब्लॉग",
    contactUs: "संपर्क करें",
    
    // Properties dropdown
    independentVillas: "स्वतंत्र विला",
    commercial: "वाणिज्यिक",
    residential: "आवासीय",
    gatedCommunity: "गेटेड कम्युनिटी",
    
    // Buttons
    addListing: "लिस्टिंग जोड़ें",
    login: "लॉगिन",
    
    // Language names
    english: "English",
    hindi: "हिंदी",
    telugu: "తెలుగు"
  },
  
  te: {
    // Top bar
    emailUs: "మాకు ఇమెయిల్ చేయండి :",
    exampleEmail: "example@mail.com",
    phoneNumber: "123-4567 890",
    
    // Logo
    logoTitle: "మెట్రో",
    logoSubtitle: "హోమ్స్",
    
    // Navigation
    buy: "కొనండి",
    rent: "అద్దె",
    sell: "అమ్మండి",
    properties: "ఆస్తులు",
    financialServices: "ఆర్థిక సేవలు",
    gallery: "గ్యాలరీ",
    blog: "బ్లాగ్",
    contactUs: "మమ్మల్ని సంప్రదించండి",
    
    // Properties dropdown
    independentVillas: "స్వతంత్ర విల్లాలు",
    commercial: "వాణిజ్య",
    residential: "ఆవాస",
    gatedCommunity: "గేటెడ్ కమ్యూనిటీ",
    
    // Buttons
    addListing: "లిస్టింగ్ జోడించండి",
    login: "లాగిన్",
    
    // Language names
    english: "English",
    hindi: "हिंदी",
    telugu: "తెలుగు"
  }
};

// Language codes mapping
const languageCodes = {
  "English": "en",
  "हिंदी": "hi", 
  "తెలుగు": "te"
};

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState("English");
  const [currentLanguageCode, setCurrentLanguageCode] = useState("en");

  // Update language code when language changes
  useEffect(() => {
    const languageCode = languageCodes[currentLanguage] || "en";
    setCurrentLanguageCode(languageCode);
    console.log(`Language changed to: ${currentLanguage} (${languageCode})`);
  }, [currentLanguage]);

  const changeLanguage = (language) => {
    console.log(`Changing language from ${currentLanguage} to ${language}`);
    setCurrentLanguage(language);
    // Store in localStorage for persistence
    localStorage.setItem('selectedLanguage', language);
  };

  // Load saved language on component mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage');
    if (savedLanguage && languageCodes[savedLanguage]) {
      console.log(`Loading saved language: ${savedLanguage}`);
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  const t = (key) => {
    return translations[currentLanguageCode]?.[key] || translations.en[key] || key;
  };

  const value = {
    currentLanguage,
    currentLanguageCode,
    changeLanguage,
    t,
    translations: translations[currentLanguageCode] || translations.en
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
