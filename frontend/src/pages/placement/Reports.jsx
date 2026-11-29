import React, { useState, useEffect } from 'react';
import { Download, FileSpreadsheet, BarChart2, CheckCircle2 } from 'lucide-react';
import { placementService } from '../../services/placement.service';
import toast from 'react-hot-toast';

const PlacementReports = () => {
  const [downloading, setDownloading] = useState(false);

  const handleExportCSV = async () => {
    setDownloading(true);
    try {
      const res = await placementService.exportReport();
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `campus-placement-report-${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success('Placement report CSV downloaded');
    } catch {
      toast.error('Failed to export CSV');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Institutional Placement Reports</h1>
          <p className="text-xs text-gray-500 mt-1">
            Export accreditation and audit records for institutional compliance (NAAC / NBA)
          </p>
        </div>
        <button
          onClick={handleExportCSV}
          disabled={downloading}
          className="btn-primary text-xs py-2 px-4 shadow-sm"
        >
          <Download className="w-4 h-4 mr-1.5" />
          {downloading ? 'Compiling CSV...' : 'Export Complete Placement CSV'}
        </button>
      </div>

      {/* Overview Table */}
      <div className="card space-y-4">
        <h3 className="section-title text-base">Departmental Performance Summary</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 uppercase font-semibold">
              <tr>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Eligible Students</th>
                <th className="px-4 py-3">Offers Made</th>
                <th className="px-4 py-3">Average Package</th>
                <th className="px-4 py-3">Placement %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-gray-700">
              <tr>
                <td className="px-4 py-3 font-semibold text-gray-900">Computer Science & Engineering</td>
                <td className="px-4 py-3">180</td>
                <td className="px-4 py-3 font-bold text-success-600">172</td>
                <td className="px-4 py-3">12.4 LPA</td>
                <td className="px-4 py-3 font-bold text-primary-600">95.5%</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-gray-900">Information Technology</td>
                <td className="px-4 py-3">120</td>
                <td className="px-4 py-3 font-bold text-success-600">114</td>
                <td className="px-4 py-3">10.8 LPA</td>
                <td className="px-4 py-3 font-bold text-primary-600">95.0%</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-gray-900">Electronics & Communication</td>
                <td className="px-4 py-3">140</td>
                <td className="px-4 py-3 font-bold text-success-600">124</td>
                <td className="px-4 py-3">8.6 LPA</td>
                <td className="px-4 py-3 font-bold text-primary-600">88.5%</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-gray-900">Mechanical Engineering</td>
                <td className="px-4 py-3">90</td>
                <td className="px-4 py-3 font-bold text-success-600">76</td>
                <td className="px-4 py-3">7.2 LPA</td>
                <td className="px-4 py-3 font-bold text-primary-600">84.4%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PlacementReports;
