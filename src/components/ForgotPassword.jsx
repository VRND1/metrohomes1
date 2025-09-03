import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FaEye, FaEyeSlash, FaEnvelope, FaLock, FaCheck, FaArrowLeft } from 'react-icons/fa';
import '../styles/Login.css';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const { resetPassword } = useAuth();
  
  const [step, setStep] = useState('email'); // 'email', 'verification', 'reset'
  const [email, setEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [countdown, setCountdown] = useState(0);

  // Mock verification code (in real app, this would come from email)
  const MOCK_VERIFICATION_CODE = '123456';

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Send password reset email
      await resetPassword(email);
      setSuccess('Password reset email sent! Check your inbox and spam folder.');
      
      // Simulate email verification step
      setTimeout(() => {
        setStep('verification');
        setCountdown(60); // 60 seconds countdown
        startCountdown();
      }, 2000);
      
    } catch (error) {
      console.error('Password reset error:', error);
      if (error.code === 'auth/user-not-found') {
        setError('No account found with this email. Please sign up first.');
      } else {
        setError('Failed to send password reset email. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerificationSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (verificationCode !== MOCK_VERIFICATION_CODE) {
      setError('Invalid verification code. Please check your email and try again.');
      return;
    }

    setSuccess('Email verified successfully! You can now reset your password.');
    setTimeout(() => {
      setStep('reset');
    }, 1500);
  };

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validate passwords
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match. Please try again.');
      return;
    }

    setLoading(true);

    try {
      // In a real app, you would verify the reset token and update the password
      // For now, we'll simulate a successful password reset
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSuccess('Password reset successfully! You can now login with your new password.');
      
      setTimeout(() => {
        navigate('/login');
      }, 3000);
      
    } catch (error) {
      setError('Failed to reset password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const startCountdown = () => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const resendVerificationCode = () => {
    setError('');
    setSuccess('Verification code resent! Check your email.');
    setCountdown(60);
    startCountdown();
  };

  const toggleNewPasswordVisibility = () => {
    setShowNewPassword(!showNewPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const goBack = () => {
    if (step === 'verification') {
      setStep('email');
      setVerificationCode('');
    } else if (step === 'reset') {
      setStep('verification');
      setNewPassword('');
      setConfirmPassword('');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <button 
            type="button" 
            className="back-button" 
            onClick={goBack}
            style={{ 
              position: 'absolute', 
              left: '20px', 
              top: '20px',
              background: 'none',
              border: 'none',
              fontSize: '18px',
              cursor: 'pointer',
              color: '#666'
            }}
          >
            <FaArrowLeft />
          </button>
          
          <h2>Password Recovery</h2>
          <p>
            {step === 'email' && 'Enter your email to receive a verification code'}
            {step === 'verification' && 'Enter the verification code sent to your email'}
            {step === 'reset' && 'Create your new password'}
          </p>
        </div>

        {error && (
          <div className="error-message">
            <span>⚠️</span>
            {error}
          </div>
        )}

        {success && (
          <div className="success-message">
            <span>✅</span>
            {success}
          </div>
        )}

        {/* Step 1: Email Input */}
        {step === 'email' && (
          <form onSubmit={handleEmailSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">
                <FaEnvelope style={{ marginRight: '8px' }} />
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email address"
                className="form-input"
              />
            </div>
            
            <button 
              type="submit" 
              className="login-button" 
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Send Verification Code'}
            </button>
          </form>
        )}

        {/* Step 2: Verification Code */}
        {step === 'verification' && (
          <form onSubmit={handleVerificationSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="verificationCode">
                <FaCheck style={{ marginRight: '8px' }} />
                Verification Code
              </label>
              <input
                type="text"
                id="verificationCode"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                required
                placeholder="Enter 6-digit code"
                className="form-input"
                maxLength="6"
                style={{ letterSpacing: '2px', fontSize: '18px', textAlign: 'center' }}
              />
              <small style={{ color: '#666', marginTop: '5px', display: 'block' }}>
                Demo Code: <strong>123456</strong>
              </small>
            </div>
            
            <button 
              type="submit" 
              className="login-button" 
              disabled={loading}
            >
              {loading ? 'Verifying...' : 'Verify Code'}
            </button>

            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <p style={{ color: '#666', fontSize: '14px' }}>
                Didn't receive the code?
                {countdown > 0 ? (
                  <span> Resend in {countdown}s</span>
                ) : (
                  <button 
                    type="button" 
                    className="toggle-button" 
                    onClick={resendVerificationCode}
                    style={{ marginLeft: '5px' }}
                  >
                    Resend Code
                  </button>
                )}
              </p>
            </div>
          </form>
        )}

        {/* Step 3: Password Reset */}
        {step === 'reset' && (
          <form onSubmit={handlePasswordReset} className="login-form">
            <div className="form-group">
              <label htmlFor="newPassword">
                <FaLock style={{ marginRight: '8px' }} />
                New Password
              </label>
              <div className="password-input-container">
                <input
                  type={showNewPassword ? "text" : "password"}
                  id="newPassword"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  placeholder="Enter new password (min 6 characters)"
                  className="form-input"
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={toggleNewPasswordVisibility}
                  tabIndex="-1"
                >
                  {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">
                <FaLock style={{ marginRight: '8px' }} />
                Confirm New Password
              </label>
              <div className="password-input-container">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  placeholder="Confirm new password"
                  className="form-input"
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={toggleConfirmPasswordVisibility}
                  tabIndex="-1"
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>
            
            <button 
              type="submit" 
              className="login-button" 
              disabled={loading}
            >
              {loading ? 'Resetting Password...' : 'Reset Password'}
            </button>
          </form>
        )}

        {/* Progress Indicator */}
        <div style={{ marginTop: '30px', textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
            <div className={`step-indicator ${step === 'email' ? 'active' : step === 'verification' || step === 'reset' ? 'completed' : ''}`}>
              1
            </div>
            <div className={`step-line ${step === 'verification' || step === 'reset' ? 'completed' : ''}`}></div>
            <div className={`step-indicator ${step === 'verification' ? 'active' : step === 'reset' ? 'completed' : ''}`}>
              2
            </div>
            <div className={`step-line ${step === 'reset' ? 'completed' : ''}`}></div>
            <div className={`step-indicator ${step === 'reset' ? 'active' : ''}`}>
              3
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', fontSize: '12px', color: '#666' }}>
            <span>Email</span>
            <span>Verify</span>
            <span>Reset</span>
          </div>
        </div>

        <div className="login-footer">
          <p>
            Remember your password?
            <button 
              type="button" 
              className="toggle-button" 
              onClick={() => navigate('/login')}
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
