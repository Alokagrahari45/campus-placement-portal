import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { placementService } from '../../services/placement.service';
import { Award, Plus, Calendar, Building2 } from 'lucide-react';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import { formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const PlacementDrives = () => {
  const [drives, setDrives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const { register, handleSubmit, reset } = useForm();

  const fetchDrives = async () => {
    setLoading(true);
    try {
      const res = await placementService.getDrives();
      setDrives(res.data?.data || []);
    } catch {
      toast.error('Failed to load placement drives');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDrives();
  }, []);

  const onCreateDrive = async (formData) => {
    try {
      await placementService.createDrive(formData);
      toast.success('Placement Drive scheduled');
      setShowModal(false);
      reset();
      fetchDrives();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create drive');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Campus Placement Drives</h1>
          <p className="text-xs text-gray-500 mt-1">
            Manage multi-company seasonal recruitment seasons and mega placement events
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary text-xs py-2 px-3"
        >
          <Plus className="w-4 h-4 mr-1" /> Create Drive Season
        </button>
      </div>

      {showModal && (
        <div className="card p-6 bg-primary-50/50 border-primary-200">
          <h3 className="section-title text-sm mb-4">Register New Placement Season</h3>
          <form onSubmit={handleSubmit(onCreateDrive)} className="space-y-3">
            <input
              type="text"
              placeholder="Drive Title (e.g. Spring 2026 Campus Drive)"
              {...register('title', { required: true })}
              className="input-field text-xs"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="date"
                placeholder="Start Date"
                {...register('startDate', { required: true })}
                className="input-field text-xs"
              />
              <input
                type="date"
                placeholder="End Date"
                {...register('endDate', { required: true })}
                className="input-field text-xs"
              />
            </div>
            <textarea
              rows={2}
              placeholder="Season notes and company participation guidelines..."
              {...register('description')}
              className="input-field text-xs"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="btn-secondary text-xs"
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary text-xs">
                Launch Drive
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Array.from({ length: 2 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : drives.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={Award}
            title="No placement drives registered"
            description="Create a recruitment drive season to anchor company participation and campus schedules."
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {drives.map((drive) => (
            <div key={drive._id} className="card space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-gray-900 text-base">{drive.title}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{drive.description || 'Institutional placement drive'}</p>
                </div>
                <Badge variant="purple" size="sm">
                  {drive.status}
                </Badge>
              </div>

              <div className="flex items-center gap-4 text-xs text-gray-500 pt-2 border-t border-gray-100">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-primary-600" />
                  {formatDate(drive.startDate)} - {formatDate(drive.endDate)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PlacementDrives;
