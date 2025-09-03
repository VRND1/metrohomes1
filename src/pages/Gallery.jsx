import React, { useState } from "react";
import { FaHeart, FaShare, FaExpand, FaTimes } from "react-icons/fa";
import "./Gallery.css";

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [likedImages, setLikedImages] = useState({});

  // Sample gallery images with property details
  const galleryImages = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1560185008-5b86e4f96337?w=600",
      alt: "Luxury Villa Exterior",
      title: "Luxury Villa in Gachibowli",
      description: "Modern villa with stunning architecture and landscaped gardens",
      category: "Villa"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600",
      alt: "Modern Apartment Interior",
      title: "Contemporary Apartment",
      description: "Elegant interior design with premium finishes and amenities",
      category: "Apartment"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600",
      alt: "Gated Community",
      title: "Gated Community Villa",
      description: "Secure community with world-class amenities and facilities",
      category: "Gated Community"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600",
      alt: "Compact Living Space",
      title: "Smart Living Apartment",
      description: "Efficiently designed space perfect for modern living",
      category: "Apartment"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600",
      alt: "Residential Plot",
      title: "Prime Residential Plot",
      description: "Excellent location with great development potential",
      category: "Plot"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600",
      alt: "Luxury Interior",
      title: "Premium Interior Design",
      description: "Luxurious interior with high-end finishes and modern amenities",
      category: "Interior"
    }
  ];

  const handleLike = (imageId) => {
    setLikedImages(prev => ({
      ...prev,
      [imageId]: !prev[imageId]
    }));
  };

  const handleShare = (image) => {
    // Simulate sharing functionality
    alert(`Sharing: ${image.title}`);
  };

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="gallery-page">
      <div className="gallery-header">
        <h1 className="gallery-title">Our Property Gallery</h1>
        <p className="gallery-subtitle">Discover our stunning collection of properties and interiors</p>
      </div>

      <div className="gallery-grid">
        {galleryImages.map((image, index) => (
          <div 
            key={image.id} 
            className="gallery-item"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="image-container">
              <img 
                src={image.src} 
                alt={image.alt} 
                className="gallery-image"
                loading="lazy"
              />
              
              {/* Overlay with actions */}
              <div className="image-overlay">
                <div className="overlay-content">
                  <h3 className="image-title">{image.title}</h3>
                  <p className="image-description">{image.description}</p>
                  <span className="image-category">{image.category}</span>
                  
                  <div className="overlay-actions">
                    <button 
                      className={`action-btn like-btn ${likedImages[image.id] ? 'liked' : ''}`}
                      onClick={() => handleLike(image.id)}
                    >
                      <FaHeart />
                    </button>
                    <button 
                      className="action-btn share-btn"
                      onClick={() => handleShare(image)}
                    >
                      <FaShare />
                    </button>
                    <button 
                      className="action-btn expand-btn"
                      onClick={() => openModal(image)}
                    >
                      <FaExpand />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for full-size image */}
      {selectedImage && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <FaTimes />
            </button>
            <img 
              src={selectedImage.src} 
              alt={selectedImage.alt} 
              className="modal-image"
            />
            <div className="modal-info">
              <h2>{selectedImage.title}</h2>
              <p>{selectedImage.description}</p>
              <span className="modal-category">{selectedImage.category}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;
