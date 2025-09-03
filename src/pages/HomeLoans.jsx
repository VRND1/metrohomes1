import React from 'react';

const HomeLoans = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Home Loans</h1>
      <p>Welcome to our Home Loans section. We offer various types of home financing solutions:</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '20px' }}>
        <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3>Personal Home Loans</h3>
          <p>Get the best rates for your dream home with our personalized loan options.</p>
          <button style={{ padding: '10px 20px', backgroundColor: '#059669', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Learn More
          </button>
        </div>
        
        <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3>Business Home Loans</h3>
          <p>Special financing solutions for business owners and investors.</p>
          <button style={{ padding: '10px 20px', backgroundColor: '#059669', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Learn More
          </button>
        </div>
        
        <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3>Construction Loans</h3>
          <p>Build your dream home from the ground up with our construction financing.</p>
          <button style={{ padding: '10px 20px', backgroundColor: '#059669', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Learn More
          </button>
        </div>
        
        <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h3>Refinance Loans</h3>
          <p>Lower your monthly payments or get cash out with our refinancing options.</p>
          <button style={{ padding: '10px 20px', backgroundColor: '#059669', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeLoans;
