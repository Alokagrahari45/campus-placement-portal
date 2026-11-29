import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { GraduationCap, Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

const ForgotPassword = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      toast.success('Password reset instructions dispatched to your email.');
    }, 1000);
  };

  return (
    <div className="card shadow-xl p-8 bg-white border-0">
      <div className="text-center mb-6">
        <div className="w-12 h-12 rounded-2xl bg-primary-600 text-white flex items-center justify-center mx-auto mb-3 shadow-lg shadow-primary-500/30">
          <GraduationCap className="w-7 h-7" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Reset Password</h2>
        <p className="text-xs text-gray-500 mt-1">
          Enter your university or recruiter email to receive recovery instructions
        </p>
      </div>

      {submitted ? (
        <div className="text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-success-50 text-success-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <p className="text-sm text-gray-700">
            Check your inbox! We've sent password reset guidance to your registered address.
          </p>
          <Link to="/login" className="btn-secondary w-full justify-center text-xs py-2">
            Return to Login
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Registered Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                placeholder="you@college.edu"
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' },
                })}
                className="input-field pl-9"
              />
            </div>
            {errors.email && (
              <p className="text-xs text-danger-500 mt-1 font-medium">{errors.email.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full justify-center py-2.5 text-sm"
          >
            {loading ? 'Sending Instructions...' : 'Send Reset Link'}
          </button>

          <Link
            to="/login"
            className="flex items-center justify-center gap-1.5 text-xs text-gray-500 hover:text-gray-900 mt-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
          </Link>
        </form>
      )}
    </div>
  );
};

export default ForgotPassword;
