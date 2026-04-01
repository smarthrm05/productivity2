import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { Eye, EyeOff, Factory, ArrowRight } from 'lucide-react';

const HERO_IMAGE = 'https://d64gsuwffb70l.cloudfront.net/69cc526c026211c478396406_1774999787399_2f1fcb22.jpg';



const LoginPage: React.FC = () => {
  const { login } = useAppContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) { setError('Please enter your email'); return; }
    if (!password.trim()) { setError('Please enter your password'); return; }
    setLoading(true);
    setTimeout(() => {
      login(email, password);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-[#1E3A8A] via-[#1E40AF] to-[#3B82F6] flex-col justify-between p-12 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-300 rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
              <Factory className="w-6 h-6 text-white" />
            </div>
            <span className="text-white text-xl font-bold tracking-tight">ProductivityPro</span>
          </div>
        </div>

        <div className="relative z-10 flex-1 flex flex-col justify-center">
          <img
            src={HERO_IMAGE}
            alt="Industry 4.0 Manufacturing"
            className="w-full max-w-lg mx-auto rounded-2xl shadow-2xl mb-10 border border-white/10"
          />
          <h1 className="text-3xl xl:text-4xl font-bold text-white leading-tight mb-4">
            Optimize Your Operations with Data-Driven Improvement
          </h1>
          <p className="text-blue-200 text-lg leading-relaxed max-w-md">
            Monitor performance, eliminate waste, and drive continuous improvement across your manufacturing operations.
          </p>
        </div>

        <div className="relative z-10 flex gap-8 text-blue-200 text-sm">
          <div>
            <div className="text-2xl font-bold text-white">500+</div>
            <div>Active Projects</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">98.5%</div>
            <div>Uptime</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">35%</div>
            <div>Avg. Improvement</div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-[#1E3A8A] rounded-lg flex items-center justify-center">
              <Factory className="w-6 h-6 text-white" />
            </div>
            <span className="text-[#1E3A8A] text-xl font-bold">ProductivityPro</span>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-1">Welcome back</h2>
          <p className="text-gray-500 mb-8">Sign in to your account to continue</p>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email / Username</label>
              <input
                type="text"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent outline-none transition-all text-gray-900 bg-gray-50 hover:bg-white"
                placeholder="Enter your email or username"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent outline-none transition-all text-gray-900 bg-gray-50 hover:bg-white pr-12"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={e => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-[#1E3A8A] focus:ring-[#1E3A8A]"
                />
                <span className="text-sm text-gray-600">Remember me</span>
              </label>
              <button type="button" className="text-sm text-[#1E3A8A] hover:text-[#1E40AF] font-medium transition-colors">
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#1E3A8A] hover:bg-[#1E40AF] text-white font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60 shadow-lg shadow-blue-900/20 hover:shadow-blue-900/30"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Don't have an account?{' '}
              <button className="text-[#1E3A8A] font-medium hover:text-[#1E40AF] transition-colors">
                Contact your administrator
              </button>
            </p>
          </div>

          <div className="mt-12 pt-6 border-t border-gray-100 text-center text-xs text-gray-400">
            <p>ProductivityPro v2.4.0 &copy; 2026 All rights reserved</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
