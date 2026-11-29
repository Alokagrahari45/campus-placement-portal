import React from 'react';
import { Filter, X, Building, ArrowUpDown } from 'lucide-react';

const TOP_COMPANIES = [
  'Google India',
  'Microsoft India',
  'Amazon India',
  'Meta',
  'Adobe Systems India',
  'Flipkart',
  'TCS (Tata Consultancy Services)',
  'Infosys Limited',
  'Wipro Technologies',
  'Accenture India',
  'Deloitte US-India',
  'Cisco Systems',
  'IBM India',
  'Oracle India',
  'Goldman Sachs',
  'Morgan Stanley',
  'Intel Corporation',
  'Samsung R&D Institute',
  'Salesforce India',
  'Uber Technologies',
  'Atlassian',
  'Swiggy',
  'Zomato',
];

const JobFilters = ({ filters, onChange, onReset }) => {
  const handleChange = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="card p-5 space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-primary-600" />
          <h3 className="font-semibold text-gray-900 text-sm">Filter Jobs</h3>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-primary-600 hover:text-primary-800 font-medium transition-colors"
        >
          Reset All
        </button>
      </div>

      {/* Sort By */}
      <div>
        <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
          <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" /> Sort By
        </label>
        <select
          value={filters.sortBy || 'latest'}
          onChange={(e) => handleChange('sortBy', e.target.value)}
          className="input-field text-xs bg-white"
        >
          <option value="latest">Latest Published</option>
          <option value="salary">Highest Package</option>
          <option value="deadline">Application Deadline</option>
        </select>
      </div>

      {/* Filter by Company */}
      <div>
        <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
          <Building className="w-3.5 h-3.5 text-gray-400" /> Company
        </label>
        <select
          value={filters.company || ''}
          onChange={(e) => handleChange('company', e.target.value)}
          className="input-field text-xs bg-white"
        >
          <option value="">All Companies</option>
          {TOP_COMPANIES.map((comp) => (
            <option key={comp} value={comp}>
              {comp}
            </option>
          ))}
        </select>
      </div>

      {/* Opportunity Type */}
      <div>
        <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider block mb-2">
          Opportunity Type
        </label>
        <select
          value={filters.jobType || ''}
          onChange={(e) => handleChange('jobType', e.target.value)}
          className="input-field text-xs bg-white"
        >
          <option value="">All Opportunities</option>
          <option value="full_time">Full Time Placement</option>
          <option value="internship">Summer Internship</option>
        </select>
      </div>

      {/* Work Mode */}
      <div>
        <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider block mb-2">
          Work Mode
        </label>
        <div className="space-y-1.5">
          {[
            { value: '', label: 'Any Mode' },
            { value: 'remote', label: 'Remote / Work From Home' },
            { value: 'hybrid', label: 'Hybrid' },
            { value: 'on_site', label: 'On-Site / In-Office' },
          ].map((mode) => (
            <label
              key={mode.value}
              className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer hover:text-gray-900"
            >
              <input
                type="radio"
                name="workMode"
                value={mode.value}
                checked={(filters.workMode || '') === mode.value}
                onChange={() => handleChange('workMode', mode.value)}
                className="text-primary-600 focus:ring-primary-500 rounded"
              />
              <span>{mode.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Minimum Package */}
      <div>
        <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider block mb-2">
          Minimum Package
        </label>
        <select
          value={filters.minSalary || ''}
          onChange={(e) => handleChange('minSalary', e.target.value)}
          className="input-field text-xs bg-white"
        >
          <option value="">Any Compensation</option>
          <option value="600000">₹6 LPA and above</option>
          <option value="1000000">₹10 LPA and above</option>
          <option value="1500000">₹15 LPA and above</option>
          <option value="2000000">₹20 LPA and above</option>
        </select>
      </div>

      {/* Location */}
      <div>
        <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider block mb-2">
          Location
        </label>
        <input
          type="text"
          placeholder="e.g. Bangalore, Hyderabad, Pune"
          value={filters.location || ''}
          onChange={(e) => handleChange('location', e.target.value)}
          className="input-field text-xs"
        />
      </div>
    </div>
  );
};

export default JobFilters;
