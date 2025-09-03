import React from 'react';

const HomeInteriors = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Home Interiors</h1>
      <p>Transform your living space with our professional interior design and renovation services:</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '20px' }}>
        <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3>Interior Design</h3>
          <p>Professional interior design services to create your perfect living space.</p>
          <button style={{ padding: '10px 20px', backgroundColor: '#059669', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Get Quote
          </button>
        </div>
        
        <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3>Renovation Services</h3>
          <p>Complete home renovation and remodeling services for modern living.</p>
          <button style={{ padding: '10px 20px', backgroundColor: '#059669', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Get Quote
          </button>
        </div>
        
        <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3>Furniture & Decor</h3>
          <p>Premium furniture and decorative items to complete your home transformation.</p>
          <button style={{ padding: '10px 20px', backgroundColor: '#059669', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Browse Catalog
          </button>
        </div>
        
        <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3>Free Consultation</h3>
          <p>Schedule a free consultation with our expert interior designers.</p>
          <button style={{ padding: '10px 20px', backgroundColor: '#059669', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeInteriors;
