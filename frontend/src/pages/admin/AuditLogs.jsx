import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/admin.service';
import { ClipboardList, Shield, Search } from 'lucide-react';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import { formatDatetime } from '../../utils/helpers';
import toast from 'react-hot-toast';

const AdminAuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      setLoading(true);
      try {
        const res = await adminService.getAuditLogs({ limit: 50 });
        setLogs(res.data?.data || []);
      } catch {
        toast.error('Failed to load audit logs');
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Security & Action Audit Logs</h1>
        <p className="text-xs text-gray-500 mt-1">
          Immutable audit trails tracking all administrative, hiring, and authentication actions
        </p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className="card p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 uppercase font-semibold">
                <tr>
                  <th className="px-4 py-3">Timestamp</th>
                  <th className="px-4 py-3">User</th>
                  <th className="px-4 py-3">Action Event</th>
                  <th className="px-4 py-3">Target Resource</th>
                  <th className="px-4 py-3">IP Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {logs.map((log) => (
                  <tr key={log._id} className="hover:bg-gray-50/50">
                    <td className="px-4 py-3 text-gray-500 whitespace-nowrap">
                      {formatDatetime(log.createdAt)}
                    </td>
                    <td className="px-4 py-3 font-semibold text-gray-900">
                      {log.performedBy?.name || 'System / Guest'}
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-primary-600 font-semibold bg-primary-50 px-2 py-0.5 rounded">
                        {log.action}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{log.resource}</td>
                    <td className="px-4 py-3 text-gray-400 font-mono text-[11px]">
                      {log.ipAddress || '127.0.0.1'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminAuditLogs;
