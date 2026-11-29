import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { GraduationCap, Building2, User, Mail, Lock, ArrowRight, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import useAuth from '../../hooks/useAuth';

const Register = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState('student');
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      role: 'student',
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      registrationNumber: '',
      branch: 'Computer Science',
      graduationYear: 2025,
      companyName: '',
      designation: '',
    },
  });

  const password = watch('password');

  const onNextStep = () => {
    setStep(2);
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const payload = { ...data, role };
      await registerUser(payload);
      toast.success('Registration successful! Please log in.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow-xl p-8 bg-white border-0">
      {/* Brand Header */}
      <div className="text-center mb-6">
        <div className="w-12 h-12 rounded-2xl bg-primary-600 text-white flex items-center justify-center mx-auto mb-3 shadow-lg shadow-primary-500/30">
          <GraduationCap className="w-7 h-7" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Create your account</h2>
        <p className="text-xs text-gray-500 mt-1">
          {step === 1 ? 'Step 1: Choose your account type' : 'Step 2: Enter your details'}
        </p>
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole('student')}
              className={`p-5 rounded-2xl border-2 text-center transition-all flex flex-col items-center gap-2 ${
                role === 'student'
                  ? 'border-primary-600 bg-primary-50/50 text-primary-900 shadow-sm'
                  : 'border-gray-200 hover:border-gray-300 text-gray-600'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-primary-600 flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="font-bold text-sm">Student</span>
              <span className="text-[11px] text-gray-500">Apply for campus jobs</span>
            </button>

            <button
              type="button"
              onClick={() => setRole('recruiter')}
              className={`p-5 rounded-2xl border-2 text-center transition-all flex flex-col items-center gap-2 ${
                role === 'recruiter'
                  ? 'border-primary-600 bg-primary-50/50 text-primary-900 shadow-sm'
                  : 'border-gray-200 hover:border-gray-300 text-gray-600'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="font-bold text-sm">Recruiter</span>
              <span className="text-[11px] text-gray-500">Post & hire talent</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onNextStep}
            className="btn-primary w-full justify-center py-2.5 mt-4 text-sm"
          >
            Continue <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      )}

      {step === 2 && (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
          {/* Full Name */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="John Doe"
                {...register('name', { required: 'Name is required' })}
                className="input-field pl-9"
              />
            </div>
            {errors.name && (
              <p className="text-xs text-danger-500 mt-1 font-medium">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                placeholder={role === 'student' ? 'student@college.edu' : 'recruiter@company.com'}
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

          {/* Role specific fields */}
          {role === 'student' ? (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Reg Number
                </label>
                <input
                  type="text"
                  placeholder="e.g. CSE2021001"
                  {...register('registrationNumber', { required: 'Reg number is required' })}
                  className="input-field uppercase"
                />
                {errors.registrationNumber && (
                  <p className="text-xs text-danger-500 mt-1 font-medium">
                    {errors.registrationNumber.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Graduation Year
                </label>
                <input
                  type="number"
                  placeholder="2025"
                  {...register('graduationYear', { valueAsNumber: true })}
                  className="input-field"
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Google India"
                  {...register('companyName', { required: 'Company name is required' })}
                  className="input-field"
                />
                {errors.companyName && (
                  <p className="text-xs text-danger-500 mt-1 font-medium">
                    {errors.companyName.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Designation
                </label>
                <input
                  type="text"
                  placeholder="e.g. HR Manager"
                  {...register('designation')}
                  className="input-field"
                />
              </div>
            </div>
          )}

          {/* Passwords */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 8, message: 'Min 8 chars' },
                })}
                className="input-field"
              />
              {errors.password && (
                <p className="text-[11px] text-danger-500 mt-1 font-medium">
                  {errors.password.message}
                </p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Confirm
              </label>
              <input
                type="password"
                placeholder="••••••••"
                {...register('confirmPassword', {
                  validate: (v) => v === password || 'Must match',
                })}
                className="input-field"
              />
              {errors.confirmPassword && (
                <p className="text-[11px] text-danger-500 mt-1 font-medium">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-2 pt-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="btn-secondary text-xs px-3"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex-1 justify-center py-2 text-sm shadow-md shadow-primary-600/20"
            >
              {loading ? 'Creating Account...' : 'Complete Registration'}
            </button>
          </div>
        </form>
      )}

      <p className="text-center text-xs text-gray-500 mt-6">
        Already registered?{' '}
        <Link to="/login" className="text-primary-600 font-semibold hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default Register;
