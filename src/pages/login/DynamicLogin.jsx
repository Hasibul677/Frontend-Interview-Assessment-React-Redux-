import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginSuccess } from '../../store/authSlice';

export default function DynamicLogin() {
  // State management
  const [selectedUserType, setSelectedUserType] = useState('member');
  const [mode, setMode] = useState('login');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    emailOrPhone: '',
    otp: '',
    storeName: ''
  });
  const [useOtp, setUseOtp] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Configuration for different user types
  const userConfig = {
    admin: {
      title: 'Admin',
      description: 'Use email + password (mocked)',
      fields: ['email', 'password'],
      validation: {
        email: value => !value || !/\S+@\S+\.\S+/.test(value) ? 'Valid email required' : null,
        password: value => !value || value.length < 6 ? 'Min 6 chars' : null
      }
    },
    member: {
      title: 'Member',
      description: 'Phone/Email + Password or OTP (mock)',
      fields: ['emailOrPhone', useOtp ? 'otp' : 'password'],
      validation: {
        emailOrPhone: value => !value ? 'Phone or email required' : null,
        password: value => (!value || value.length < 6) && !useOtp ? 'Min 6 chars' : null,
        otp: value => (!value || value.length !== 6) && useOtp ? 'Enter 6-digit OTP' : null
      }
    },
    merchant: {
      title: 'Merchant',
      description: 'Store Details + Password (mock)',
      fields: ['storeName', 'email', 'password'],
      validation: {
        storeName: value => !value ? 'Store name required' : null,
        email: value => !value || !/\S+@\S+\.\S+/.test(value) ? 'Valid email required' : null,
        password: value => !value || value.length < 6 ? 'Min 6 chars' : null
      }
    }
  };

  // Get current configuration based on user type
  const config = userConfig[selectedUserType];

  // Handle input changes
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // Validate form
  const validate = () => {
    const newErrors = {};
    
    // Check each field in the current config
    config.fields.forEach(field => {
      const error = config.validation[field](formData[field]);
      if (error) {
        newErrors[field] = error;
      }
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const onSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      dispatch(loginSuccess({ role: selectedUserType, token: `${selectedUserType}-token` }));
      navigate(`/dashboard/${selectedUserType}`, { replace: true });
      setLoading(false);
    }, 600);
  };

  // Render appropriate input field based on type
  const renderField = (field) => {
    const fieldConfig = {
      email: {
        label: 'Email',
        type: 'email',
        placeholder: selectedUserType === 'admin' ? 'admin@example.com' : 'merchant@shop.com'
      },
      password: {
        label: 'Password',
        type: 'password',
        placeholder: '••••••••'
      },
      emailOrPhone: {
        label: 'Phone or Email',
        type: 'text',
        placeholder: 'email@domain.com or 555-1234'
      },
      otp: {
        label: 'OTP',
        type: 'text',
        placeholder: '123456'
      },
      storeName: {
        label: 'Store Name',
        type: 'text',
        placeholder: 'Acme Shop'
      }
    };

    const currentField = fieldConfig[field];
    
    return (
      <div key={field}>
        <label className="block text-sm mb-1">{currentField.label}</label>
        <input
          type={currentField.type}
          className="w-full border rounded px-3 py-2"
          value={formData[field]}
          onChange={e => handleInputChange(field, e.target.value)}
          placeholder={currentField.placeholder}
        />
        {errors[field] && <p className="text-red-600 text-sm">{errors[field]}</p>}
      </div>
    );
  };

  return (
<div className="max-w-md mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
  <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 text-white text-center">
    <h1 className="text-2xl font-bold">Welcome Back!</h1>
    <p className="text-sm opacity-90">Sign in or create an account</p>
  </div>
  
  <div className="p-6">
    {/* User Type Selection */}
    <div className="mb-6">
      <div className="flex gap-3 bg-gray-100 p-1 rounded-lg">
        {Object.keys(userConfig).map(type => (
          <button
            key={type}
            onClick={() => {
              setSelectedUserType(type);
              setErrors({});
              setFormData({
                email: '',
                password: '',
                emailOrPhone: '',
                otp: '',
                storeName: ''
              });
              setUseOtp(false);
            }}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${selectedUserType === type 
              ? 'bg-white shadow-md text-blue-600' 
              : 'text-gray-600 hover:text-gray-800'}`}
          >
            <span className="capitalize">{type}</span>
          </button>
        ))}
      </div>
    </div>

    <div className="mb-4">
      <p className="text-sm text-gray-600 mt-1">{config.description}</p>
    </div>
    
    <form onSubmit={onSubmit} className="space-y-4">
      {/* Render fields based on user type */}
      {config.fields.map(field => renderField(field))}
      
      {/* OTP toggle for member */}
      {selectedUserType === 'member' && (
        <div className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg">
          <div className="relative inline-flex items-center cursor-pointer">
            <input
              id="otpToggle"
              type="checkbox"
              checked={useOtp}
              onChange={e => {
                setUseOtp(e.target.checked);
                setErrors({});
              }}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </div>
          <label htmlFor="otpToggle" className="text-sm font-medium text-gray-700 cursor-pointer">
            Use OTP Login
          </label>
        </div>
      )}
      
      <button
        disabled={loading}
        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
      >
        {loading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processing...
          </>
        ) : (
          mode === 'login' ? 'Sign In' : 'Create Account'
        )}
      </button>
    </form>
    
    <div className="mt-6 pt-4 border-t border-gray-200">
      <div className="text-sm text-center text-gray-600">
        {mode === 'login' ? (
          <span>
            Don't have an account?{' '}
            <button className="text-blue-600 font-medium hover:text-blue-800 transition-colors" onClick={() => setMode('register')}>
              Sign up
            </button>
          </span>
        ) : (
          <span>
            Already have an account?{' '}
            <button className="text-blue-600 font-medium hover:text-blue-800 transition-colors" onClick={() => setMode('login')}>
              Sign in
            </button>
          </span>
        )}
      </div>
    </div>
  </div>
</div>
  );
}