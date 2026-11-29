import React, { useState, useEffect } from 'react';
import { interviewService } from '../../services/interview.service';
import { Calendar, Video, Clock, MapPin, Building2, ExternalLink } from 'lucide-react';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import { formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const Interviews = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        const res = await interviewService.getAll ? interviewService.getAll() : interviewService.getStudentInterviews();
        setInterviews(res.data?.data || []);
      } catch (err) {
        toast.error('Failed to load interviews');
      } finally {
        setLoading(false);
      }
    };

    fetchInterviews();
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Interview Schedules</h1>
        <p className="text-xs text-gray-500 mt-1">
          Stay on top of technical discussions and HR interviews
        </p>
      </div>

      {interviews.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={Calendar}
            title="No scheduled interviews"
            description="When recruiters shortlist your profile for technical discussions, the meeting links and schedules will appear here."
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {interviews.map((item) => (
            <div key={item._id} className="card space-y-4 hover:border-primary-200 transition-all">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-gray-900 text-base">
                    {item.job?.title || 'Technical Round'}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium">Round {item.round || 1}</p>
                </div>
                <Badge variant={item.status === 'completed' ? 'success' : 'info'} size="sm">
                  {item.status}
                </Badge>
              </div>

              <div className="space-y-2 text-xs text-gray-600 bg-gray-50/70 p-3 rounded-xl border border-gray-100">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary-600" />
                  <span className="font-semibold text-gray-800">{formatDate(item.date)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span>Time: {item.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  {item.type === 'online' ? (
                    <Video className="w-4 h-4 text-primary-600" />
                  ) : (
                    <MapPin className="w-4 h-4 text-gray-400" />
                  )}
                  <span className="capitalize">{item.type} Assessment</span>
                </div>
              </div>

              {item.notes && (
                <p className="text-xs text-gray-500 italic">
                  Note: "{item.notes}"
                </p>
              )}

              {item.meetingLink && (
                <a
                  href={item.meetingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full justify-center text-xs py-2"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Join Virtual Meeting
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Interviews;
