import React from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Building2,
  Briefcase,
  CheckCircle,
  TrendingUp,
  Shield,
  ArrowRight,
  Sparkles,
  Users,
} from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-primary-500 selection:text-white">
      {/* Navbar */}
      <nav className="border-b border-gray-100 sticky top-0 bg-white/80 backdrop-blur-md z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white shadow-md shadow-primary-500/20">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="font-bold text-lg text-gray-900 tracking-tight">CampusHire</span>
              <span className="text-xs text-primary-600 font-semibold block -mt-1">Placement Portal</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="btn-secondary text-sm">
              Log In
            </Link>
            <Link to="/register" className="btn-primary text-sm shadow-sm shadow-primary-600/30">
              Register
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 overflow-hidden bg-gradient-to-b from-primary-50/50 via-white to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-100/70 text-primary-700 text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5" /> Next-Gen Placement & Internship Platform
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight max-w-4xl mx-auto mb-6">
            Connecting Top Campus Talent with <span className="text-primary-600">Industry Leaders</span>
          </h1>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            A unified recruitment ecosystem for Students, Recruiters, and Placement Officers. Automated eligibility verification, instant applications, and real-time drive tracking.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="btn-primary text-base px-6 py-3 w-full sm:w-auto shadow-lg shadow-primary-500/25">
              Get Started as Student <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
            <Link to="/register" className="btn-secondary text-base px-6 py-3 w-full sm:w-auto">
              Post Jobs as Recruiter
            </Link>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-16 p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
            <div>
              <p className="text-3xl font-extrabold text-primary-600">500+</p>
              <p className="text-xs text-gray-500 mt-1 font-medium">Hiring Companies</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-gray-900">12,000+</p>
              <p className="text-xs text-gray-500 mt-1 font-medium">Placed Students</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-primary-600">96.4%</p>
              <p className="text-xs text-gray-500 mt-1 font-medium">Placement Rate</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-gray-900">44 LPA</p>
              <p className="text-xs text-gray-500 mt-1 font-medium">Highest Package</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Pillars */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Architected for Production Recruitment</h2>
            <p className="text-gray-500 text-sm mt-3">
              Eliminate recruitment friction with role-specific workspaces designed for scale and enterprise reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card space-y-4 hover:border-primary-200 transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-gray-900">For Students</h3>
              <ul className="space-y-2 text-xs text-gray-600">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success-500 flex-shrink-0" /> One-click application with verified profiles</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success-500 flex-shrink-0" /> Automated CGPA & backlog eligibility checks</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success-500 flex-shrink-0" /> Live stage-by-stage application timeline</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success-500 flex-shrink-0" /> Integrated interview invites & calendars</li>
              </ul>
            </div>

            <div className="card space-y-4 hover:border-purple-200 transition-all">
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-gray-900">For Recruiters</h3>
              <ul className="space-y-2 text-xs text-gray-600">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success-500 flex-shrink-0" /> Post full-time & internship job requisitions</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success-500 flex-shrink-0" /> Filter candidates by CGPA, branch, and skills</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success-500 flex-shrink-0" /> Bulk candidate shortlisting and rejection</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success-500 flex-shrink-0" /> Export applicant databases directly to CSV</li>
              </ul>
            </div>

            <div className="card space-y-4 hover:border-green-200 transition-all">
              <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-gray-900">For Placement Cell</h3>
              <ul className="space-y-2 text-xs text-gray-600">
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success-500 flex-shrink-0" /> Company verification & job posting approvals</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success-500 flex-shrink-0" /> Department-wise placement rate analytics</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success-500 flex-shrink-0" /> Full audit trails and security monitoring</li>
                <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-success-500 flex-shrink-0" /> Placement drive lifecycle coordination</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-primary-600" />
            <span className="font-semibold text-gray-800">CampusHire Portal</span>
            <span>© 2026 Production CSE Placement Portal</span>
          </div>
          <div className="flex items-center gap-6">
            <span>Built with React, Express, MongoDB & Tailwind</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
