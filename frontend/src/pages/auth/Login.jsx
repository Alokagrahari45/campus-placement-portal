import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { GraduationCap, Eye, EyeOff, Lock, Mail, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import useAuth from '../../hooks/useAuth';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const user = await login(data.email, data.password);
      if (!user) {
        throw new Error('Invalid response from server');
      }
      toast.success(`Welcome back, ${user.name || user.email || 'User'}!`);
      // Role-based redirect
      if (user.role === 'student') navigate('/student/dashboard');
      else if (user.role === 'recruiter') navigate('/recruiter/dashboard');
      else if (user.role === 'placement_officer') navigate('/placement/dashboard');
      else if (user.role === 'admin') navigate('/admin/dashboard');
      else navigate('/student/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  // Quick credentials helper for demonstration
  const setDemo = (email, password) => {
    setValue('email', email);
    setValue('password', password);
  };

  return (
    <div className="card shadow-xl p-8 bg-white border-0">
      {/* Brand Header */}
      <div className="text-center mb-8">
        <div className="w-12 h-12 rounded-2xl bg-primary-600 text-white flex items-center justify-center mx-auto mb-3 shadow-lg shadow-primary-500/30">
          <GraduationCap className="w-7 h-7" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Sign in to CampusHire</h2>
        <p className="text-xs text-gray-500 mt-1">
          Access your placement dashboard and active applications
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Email */}
        <div>
          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
            Email Address
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              placeholder="you@college.edu or company.com"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: 'Invalid email address',
                },
              })}
              className="input-field pl-9"
            />
          </div>
          {errors.email && (
            <p className="text-xs text-danger-500 mt-1 font-medium">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Password
            </label>
            <Link to="/forgot-password" className="text-xs text-primary-600 hover:underline">
              Forgot?
            </Link>
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              {...register('password', { required: 'Password is required' })}
              className="input-field pl-9 pr-9"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs text-danger-500 mt-1 font-medium">{errors.password.message}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full justify-center py-2.5 shadow-md shadow-primary-600/20 text-sm mt-2"
        >
          {loading ? 'Authenticating...' : 'Sign In'}
          <ArrowRight className="w-4 h-4 ml-1" />
        </button>
      </form>

      {/* Demo helper */}
      <div className="mt-6 pt-4 border-t border-gray-100 text-center">
        <p className="text-[11px] text-gray-400 font-medium mb-2">Quick test accounts:</p>
        <div className="flex flex-wrap justify-center gap-1.5 text-[11px]">
          <button
            type="button"
            onClick={() => setDemo('rahul.student@test.com', 'Test@1234')}
            className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 hover:bg-blue-100"
          >
            Student
          </button>
          <button
            type="button"
            onClick={() => setDemo('priya.recruiter@google.com', 'Test@1234')}
            className="px-2 py-0.5 rounded bg-purple-50 text-purple-700 hover:bg-purple-100"
          >
            Recruiter
          </button>
          <button
            type="button"
            onClick={() => setDemo('admin@campus.edu', 'Admin@1234')}
            className="px-2 py-0.5 rounded bg-red-50 text-red-700 hover:bg-red-100"
          >
            Admin
          </button>
        </div>
      </div>

      <p className="text-center text-xs text-gray-500 mt-6">
        Don't have an account?{' '}
        <Link to="/register" className="text-primary-600 font-semibold hover:underline">
          Register now
        </Link>
      </p>
    </div>
  );
};

export default Login;
