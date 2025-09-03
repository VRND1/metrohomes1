import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { isMainAdmin } from '../config/adminConfig';
import { FaCheck, FaTimes, FaUser, FaEnvelope, FaCalendar } from 'react-icons/fa';
import '../styles/Login.css';

const SellerApprovalSystem = () => {
  const { currentUser } = useAuth();
  const [pendingSellers, setPendingSellers] = useState([]);
  const [approvedSellers, setApprovedSellers] = useState([]);
  const [rejectedSellers, setRejectedSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  // Mock data for demonstration - in real app, this would come from Firebase
  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      setPendingSellers([
        {
          id: 1,
          email: 'seller1@example.com',
          name: 'John Smith',
          phone: '+1234567890',
          requestDate: '2024-01-15',
          reason: 'Professional real estate agent with 5 years experience'
        },
        {
          id: 2,
          email: 'seller2@example.com',
          name: 'Sarah Johnson',
          phone: '+1987654321',
          requestDate: '2024-01-16',
          reason: 'Property developer with portfolio of 20+ properties'
        }
      ]);
      setApprovedSellers([
        {
          id: 3,
          email: 'approved@example.com',
          name: 'Mike Wilson',
          phone: '+1122334455',
          requestDate: '2024-01-10',
          approvedDate: '2024-01-12'
        }
      ]);
      setRejectedSellers([
        {
          id: 4,
          email: 'rejected@example.com',
          name: 'Tom Brown',
          phone: '+1555666777',
          requestDate: '2024-01-08',
          rejectedDate: '2024-01-09',
          reason: 'Incomplete documentation'
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const handleApprove = async (seller) => {
    try {
      // In real app, this would update Firebase
      setPendingSellers(prev => prev.filter(s => s.id !== seller.id));
      setApprovedSellers(prev => [...prev, { ...seller, approvedDate: new Date().toISOString().split('T')[0] }]);
      
      setMessage(`Seller ${seller.name} approved successfully!`);
      setMessageType('success');
      
      setTimeout(() => {
        setMessage('');
        setMessageType('');
      }, 3000);
    } catch (error) {
      setMessage('Error approving seller');
      setMessageType('error');
    }
  };

  const handleReject = async (seller, reason) => {
    try {
      // In real app, this would update Firebase
      setPendingSellers(prev => prev.filter(s => s.id !== seller.id));
      setRejectedSellers(prev => [...prev, { 
        ...seller, 
        rejectedDate: new Date().toISOString().split('T')[0],
        reason: reason || 'No reason provided'
      }]);
      
      setMessage(`Seller ${seller.name} rejected`);
      setMessageType('success');
      
      setTimeout(() => {
        setMessage('');
        setMessageType('');
      }, 3000);
    } catch (error) {
      setMessage('Error rejecting seller');
      setMessageType('error');
    }
  };

  if (!currentUser || !isMainAdmin(currentUser.email)) {
    return (
      <div className="admin-management">
        <div className="admin-management-card">
          <h2>⚠️ Access Denied</h2>
          <p>Only the main admin can access the seller approval system.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="admin-management">
        <div className="admin-management-card">
          <h2>Loading...</h2>
          <p>Please wait while we load the seller requests.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-management">
      <div className="admin-management-card" style={{ maxWidth: '800px' }}>
        <h2>Seller Approval System</h2>
        <p>Manage seller requests and approvals</p>

        {message && (
          <div className={`message ${messageType === 'error' ? 'error-message' : 'success-message'}`}>
            {message}
          </div>
        )}

        {/* Pending Requests */}
        <div className="seller-section">
          <h3>📋 Pending Requests ({pendingSellers.length})</h3>
          {pendingSellers.length === 0 ? (
            <p style={{ color: '#6c757d', fontStyle: 'italic' }}>No pending seller requests</p>
          ) : (
            <div className="seller-list">
              {pendingSellers.map(seller => (
                <div key={seller.id} className="seller-card pending">
                  <div className="seller-info">
                    <div className="seller-header">
                      <FaUser className="seller-icon" />
                      <div>
                        <h4>{seller.name}</h4>
                        <p><FaEnvelope /> {seller.email}</p>
                        <p>📞 {seller.phone}</p>
                        <p><FaCalendar /> Requested: {seller.requestDate}</p>
                      </div>
                    </div>
                    <div className="seller-reason">
                      <strong>Reason:</strong> {seller.reason}
                    </div>
                  </div>
                  <div className="seller-actions">
                    <button
                      onClick={() => handleApprove(seller)}
                      className="approve-btn"
                    >
                      <FaCheck /> Approve
                    </button>
                    <button
                      onClick={() => handleReject(seller, prompt('Reason for rejection:'))}
                      className="reject-btn"
                    >
                      <FaTimes /> Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Approved Sellers */}
        <div className="seller-section">
          <h3>✅ Approved Sellers ({approvedSellers.length})</h3>
          {approvedSellers.length === 0 ? (
            <p style={{ color: '#6c757d', fontStyle: 'italic' }}>No approved sellers</p>
          ) : (
            <div className="seller-list">
              {approvedSellers.map(seller => (
                <div key={seller.id} className="seller-card approved">
                  <div className="seller-info">
                    <div className="seller-header">
                      <FaUser className="seller-icon" />
                      <div>
                        <h4>{seller.name}</h4>
                        <p><FaEnvelope /> {seller.email}</p>
                        <p>📞 {seller.phone}</p>
                        <p><FaCalendar /> Approved: {seller.approvedDate}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Rejected Sellers */}
        <div className="seller-section">
          <h3>❌ Rejected Sellers ({rejectedSellers.length})</h3>
          {rejectedSellers.length === 0 ? (
            <p style={{ color: '#6c757d', fontStyle: 'italic' }}>No rejected sellers</p>
          ) : (
            <div className="seller-list">
              {rejectedSellers.map(seller => (
                <div key={seller.id} className="seller-card rejected">
                  <div className="seller-info">
                    <div className="seller-header">
                      <FaUser className="seller-icon" />
                      <div>
                        <h4>{seller.name}</h4>
                        <p><FaEnvelope /> {seller.email}</p>
                        <p>📞 {seller.phone}</p>
                        <p><FaCalendar /> Rejected: {seller.rejectedDate}</p>
                      </div>
                    </div>
                    <div className="seller-reason">
                      <strong>Reason:</strong> {seller.reason}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SellerApprovalSystem;
