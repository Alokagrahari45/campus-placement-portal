import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { adminService } from '../../services/admin.service';
import { Building2, Plus, CheckCircle, Trash2 } from 'lucide-react';
import Badge from '../../components/common/Badge';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import toast from 'react-hot-toast';

const AdminDepartments = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);

  const { register, handleSubmit, reset } = useForm();

  const fetchDepartments = async () => {
    setLoading(true);
    try {
      const res = await adminService.getDepartments();
      setDepartments(res.data?.data || []);
    } catch {
      toast.error('Failed to load departments');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const onAddDepartment = async (formData) => {
    try {
      await adminService.createDepartment(formData);
      toast.success('Department created');
      setShowAdd(false);
      reset();
      fetchDepartments();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create department');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Academic Departments & Branches</h1>
          <p className="text-xs text-gray-500 mt-1">
            Maintain campus branches used for eligibility filtering and student classification
          </p>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="btn-primary text-xs py-2 px-3"
        >
          <Plus className="w-4 h-4 mr-1" /> Add Department
        </button>
      </div>

      {showAdd && (
        <form onSubmit={handleSubmit(onAddDepartment)} className="card p-5 bg-gray-50 space-y-3">
          <h3 className="section-title text-xs">New Department Entry</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              placeholder="Department Name (e.g. Artificial Intelligence)"
              {...register('name', { required: true })}
              className="input-field text-xs sm:col-span-2"
            />
            <input
              type="text"
              placeholder="Branch Code (e.g. AI-ML)"
              {...register('code')}
              className="input-field text-xs uppercase"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="btn-secondary text-xs"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary text-xs">
              Save Department
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {departments.map((dept) => (
            <div key={dept._id} className="card p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center font-bold text-sm">
                  {dept.code || 'ENG'}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-xs">{dept.name}</h3>
                  <span className="text-[10px] text-success-600 font-medium">Active Branch</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDepartments;
