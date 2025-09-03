import React, { useState } from 'react';
import { Eye, EyeOff, Lock, User, Mail, Shield, Building, ShoppingCart, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../styles/AdminLogin.css';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'admin'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Mock user database with different roles
  const users = [
    {
      id: 1,
      email: 'vrndasso@gmail.com', // EXCLUSIVE admin access
      password: 'admin123',
      role: 'admin',
      name: 'Main Administrator',
      permissions: ['full_access', 'manage_users', 'manage_properties', 'manage_agents', 'view_analytics', 'manage_content']
    },
    {
      id: 2,
      email: 'buyer@metrohomes.com',
      password: 'buyer123',
      role: 'buyer',
      name: 'John Buyer',
      permissions: ['view_properties', 'save_favorites', 'contact_agents', 'view_property_details']
    },
    {
      id: 3,
      email: 'seller@metrohomes.com',
      password: 'seller123',
      role: 'seller',
      name: 'Sarah Seller',
      permissions: ['view_properties', 'manage_own_properties', 'contact_agents', 'view_analytics']
    },
    {
      id: 4,
      email: 'merchant@metrohomes.com',
      password: 'merchant123',
      role: 'merchant',
      name: 'Mike Merchant',
      permissions: ['view_properties', 'manage_services', 'contact_agents', 'view_limited_analytics']
    }
  ];

  const roleInfo = {
    admin: {
      title: 'Administrator',
      description: 'Full system access and control',
      icon: Shield,
      color: '#e74c3c',
      features: [
        'Manage all users and properties',
        'Access to analytics and reports',
        'Content management',
        'System configuration',
        'Agent management',
        'Full administrative control'
      ]
    },
    buyer: {
      title: 'Property Buyer',
      description: 'Browse and purchase properties',
      icon: Home,
      color: '#3498db',
      features: [
        'Browse all properties',
        'Save favorite properties',
        'Contact agents directly',
        'View property details',
        'Schedule property visits',
        'Receive property alerts'
      ]
    },
    seller: {
      title: 'Property Seller',
      description: 'List and manage your properties',
      icon: Building,
      color: '#27ae60',
      features: [
        'List your properties',
        'Manage property listings',
        'View property analytics',
        'Contact potential buyers',
        'Update property details',
        'Track property views'
      ]
    },
    merchant: {
      title: 'Service Merchant',
      description: 'Provide services to the platform',
      icon: ShoppingCart,
      color: '#f39c12',
      features: [
        'List your services',
        'Manage service offerings',
        'Contact clients',
        'View service analytics',
        'Update service details',
        'Track service requests'
      ]
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError(''); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Find user in database
      const user = users.find(u => 
        u.email === formData.email && 
        u.password === formData.password && 
        u.role === formData.role
      );

      if (user) {
        // Store user data in localStorage
        localStorage.setItem('user', JSON.stringify({
          id: user.id,
          email: user.email,
          role: user.role,
          name: user.name,
          permissions: user.permissions,
          loginTime: new Date().toISOString()
        }));

        // Redirect based on role
        switch (user.role) {
          case 'admin':
            navigate('/admin-dashboard');
            break;
          case 'buyer':
            navigate('/buyer-dashboard');
            break;
          case 'seller':
            navigate('/seller-dashboard');
            break;
          case 'merchant':
            navigate('/merchant-dashboard');
            break;
          default:
            navigate('/dashboard');
        }
      } else {
        setError('Invalid credentials. Please check your email, password, and role selection.');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const getRoleIcon = (role) => {
    const IconComponent = roleInfo[role]?.icon || User;
    return <IconComponent size={20} />;
  };

  return (
    <div className="admin-login-container">
      <div className="login-background">
        <div className="background-overlay"></div>
      </div>

      <div className="login-content">
        <div className="login-card">
          {/* Header */}
          <div className="login-header">
            <div className="logo-section">
              <span className="logo-icon">🏠</span>
              <div>
                <h1 className="logo-title">Metro Homes</h1>
                <p className="logo-subtitle">Authentication Portal</p>
              </div>
            </div>
            <p className="login-subtitle">Sign in to access your account</p>
          </div>

          {/* Role Selection */}
          <div className="role-selection">
            <h3>Select Your Role</h3>
            <div className="role-options">
              {Object.entries(roleInfo).map(([role, info]) => (
                <div
                  key={role}
                  className={`role-option ${formData.role === role ? 'active' : ''}`}
                  onClick={() => setFormData(prev => ({ ...prev, role }))}
                >
                  <div className="role-icon" style={{ color: info.color }}>
                    {getRoleIcon(role)}
                  </div>
                  <div className="role-details">
                    <h4>{info.title}</h4>
                    <p>{info.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">
                <Mail size={16} />
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">
                <Lock size={16} />
                Password
              </label>
              <div className="password-input-container">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Enter your password"
                  required
                  className="form-input"
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="password-toggle"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="error-message">
                <span>⚠️</span>
                {error}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="login-button"
            >
              {isLoading ? (
                <div className="loading-spinner"></div>
              ) : (
                <>
                  <User size={16} />
                  Sign In
                </>
              )}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="demo-credentials">
            <h4>Demo Credentials</h4>
            <div className="credential-cards">
              <div className="credential-card">
                <h5>Main Admin (Exclusive Access)</h5>
                <p>Email: vrndasso@gmail.com</p>
                <p>Password: admin123</p>
                <p style={{color: '#dc2626', fontSize: '12px', fontWeight: 'bold'}}>⚠️ ONLY this email has admin access</p>
              </div>
              <div className="credential-card">
                <h5>Buyer</h5>
                <p>Email: buyer@metrohomes.com</p>
                <p>Password: buyer123</p>
              </div>
              <div className="credential-card">
                <h5>Seller</h5>
                <p>Email: seller@metrohomes.com</p>
                <p>Password: seller123</p>
              </div>
              <div className="credential-card">
                <h5>Merchant</h5>
                <p>Email: merchant@metrohomes.com</p>
                <p>Password: merchant123</p>
              </div>
            </div>
          </div>

          {/* Role Features */}
          <div className="role-features">
            <h4>Features for {roleInfo[formData.role]?.title}</h4>
            <ul className="features-list">
              {roleInfo[formData.role]?.features.map((feature, index) => (
                <li key={index}>
                  <span className="feature-icon">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Footer */}
          <div className="login-footer">
            <p>Need help? Contact support at support@metrohomes.com</p>
            <p>© 2024 Metro Homes. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin; 