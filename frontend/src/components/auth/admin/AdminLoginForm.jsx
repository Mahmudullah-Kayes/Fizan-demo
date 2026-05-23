import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  EyeIcon, 
  EyeSlashIcon, 
  ShieldCheckIcon, 
  LockClosedIcon,
  UserIcon,
  ComputerDesktopIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

export default function AdminLoginForm() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    captcha: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [captcha, setCaptcha] = useState({ question: '', answer: 0 });
  const [loginAttempts, setLoginAttempts] = useState(0);

  // Generate math captcha
  const generateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 20) + 1;
    const num2 = Math.floor(Math.random() * 20) + 1;
    const operators = ['+', '-', '×'];
    const operator = operators[Math.floor(Math.random() * operators.length)];
    
    let answer;
    let question;
    
    switch (operator) {
      case '+':
        answer = num1 + num2;
        question = `${num1} + ${num2}`;
        break;
      case '-':
        answer = Math.max(num1, num2) - Math.min(num1, num2);
        question = `${Math.max(num1, num2)} - ${Math.min(num1, num2)}`;
        break;
      case '×':
        const smallNum1 = Math.floor(Math.random() * 10) + 1;
        const smallNum2 = Math.floor(Math.random() * 10) + 1;
        answer = smallNum1 * smallNum2;
        question = `${smallNum1} × ${smallNum2}`;
        break;
      default:
        answer = num1 + num2;
        question = `${num1} + ${num2}`;
    }
    
    setCaptcha({ question, answer });
    setFormData(prev => ({ ...prev, captcha: '' }));
  };

  // Initialize captcha on component mount
  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validate captcha first
    if (parseInt(formData.captcha) !== captcha.answer) {
      setError('Incorrect captcha answer. Please try again.');
      setLoginAttempts(prev => prev + 1);
      generateCaptcha();
      setLoading(false);
      return;
    }

    // Basic validation
    if (!formData.username.trim()) {
      setError('Username is required');
      setLoading(false);
      return;
    }

    if (!formData.password.trim()) {
      setError('Password is required');
      setLoading(false);
      return;
    }

    try {
      // TODO: Implement admin login API call with enhanced security
      console.log('Admin Login:', { 
        username: formData.username, 
        password: formData.password,
        attempts: loginAttempts + 1
      });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // TODO: Handle successful admin login (redirect to dashboard, store admin token, etc.)
      alert('Admin login successful! Redirecting to dashboard...');
      window.location.href = '/admin/dashboard';
      
      // Reset form
      setFormData({ username: '', password: '', captcha: '' });
      setLoginAttempts(0);
      generateCaptcha();
    } catch (err) {
      setError('Invalid admin credentials. Access denied.');
      setLoginAttempts(prev => prev + 1);
      generateCaptcha();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-4xl w-full grid md:grid-cols-2">
        
        {/* Left Side - Illustration */}
        <div className="bg-gray-50 flex items-center justify-center p-8">
          <div className="text-center">
            {/* Admin Illustration */}
            <div className="mb-8">
              <div className="relative">
                {/* Simple admin illustration */}
                <div className="w-64 h-48 mx-auto bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <ShieldCheckIcon className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                    <ComputerDesktopIcon className="w-12 h-12 text-gray-600 mx-auto mb-2" />
                    <div className="flex justify-center space-x-2 mt-4">
                      <UserIcon className="w-8 h-8 text-blue-500" />
                      <UserIcon className="w-8 h-8 text-green-500" />
                      <UserIcon className="w-8 h-8 text-purple-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="p-8 flex flex-col justify-center">
          <div className="max-w-sm mx-auto w-full">
            
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-gray-800 mb-2">ADMIN PORTAL</h1>
              <p className="text-gray-600">Welcome back, please login to your account.</p>
            </div>
            {/* Security Status */}
            {loginAttempts > 0 && (
              <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-lg text-sm">
                ⚠️ {loginAttempts} failed attempt{loginAttempts > 1 ? 's' : ''} detected
              </div>
            )}

            <form className="space-y-4" onSubmit={handleSubmit}>
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              {/* Username Field */}
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    id="username"
                    name="username"
                    type="text"
                    required
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="admin@mettabd.com"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <LockClosedIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="••••••••••••"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeSlashIcon className="h-5 w-5" />
                    ) : (
                      <EyeIcon className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Math Captcha */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Solve: {captcha.question} =
                </label>
                <div className="flex space-x-2">
                  <input
                    id="captcha"
                    name="captcha"
                    type="number"
                    required
                    value={formData.captcha}
                    onChange={handleChange}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="32"
                  />
                  <button
                    type="button"
                    onClick={generateCaptcha}
                    className="px-3 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    title="Generate new captcha"
                  >
                    <ArrowPathIcon className="h-5 w-5 text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center">
                <input
                  id="remember"
                  name="remember"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="remember" className="ml-2 block text-sm text-gray-600">
                  Remember me
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Logging in...
                  </div>
                ) : (
                  'Login'
                )}
              </button>
            </form>

            {/* Footer */}
            <div className="mt-8 text-center">
              <Link 
                to="/" 
                className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
              >
                ← Return to Main Website
              </Link>
              <p className="text-xs text-gray-500 mt-4">
                © 2024 METTA Admin Portal
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
