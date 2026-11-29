import React, { useState, useEffect } from 'react';
import { applicationService } from '../../services/application.service';
import ApplicationCard from '../../components/applications/ApplicationCard';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import EmptyState from '../../components/common/EmptyState';
import { FileText } from 'lucide-react';
import toast from 'react-hot-toast';

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const res = await applicationService.getMyApplications();
      setApplications(res.data?.data || []);
    } catch (err) {
      toast.error('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleWithdraw = async (applicationId) => {
    if (!window.confirm('Are you sure you want to withdraw this application?')) return;

    try {
      await applicationService.withdraw(applicationId);
      toast.success('Application withdrawn');
      fetchApplications();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Withdrawal failed');
    }
  };

  const filteredApps = applications.filter((app) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'shortlisted') return app.status === 'shortlisted';
    if (activeTab === 'interview') return app.status === 'interview_scheduled';
    if (activeTab === 'selected') return app.status === 'selected';
    if (activeTab === 'rejected') return app.status === 'rejected';
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="page-title">My Applications</h1>
        <p className="text-xs text-gray-500 mt-1">
          Monitor your application lifecycle stages and scheduled assessments
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 gap-6 text-xs font-semibold">
        {[
          { key: 'all', label: `All (${applications.length})` },
          {
            key: 'shortlisted',
            label: `Shortlisted (${applications.filter((a) => a.status === 'shortlisted').length})`,
          },
          {
            key: 'interview',
            label: `Interview (${applications.filter((a) => a.status === 'interview_scheduled').length})`,
          },
          {
            key: 'selected',
            label: `Selected (${applications.filter((a) => a.status === 'selected').length})`,
          },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`pb-3 transition-colors relative ${
              activeTab === tab.key
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Applications List */}
      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : filteredApps.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={FileText}
            title="No applications in this category"
            description="You don't have any application records matching the selected status filter."
          />
        </div>
      ) : (
        <div className="space-y-4">
          {filteredApps.map((app) => (
            <ApplicationCard
              key={app._id}
              application={app}
              onWithdraw={handleWithdraw}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyApplications;
