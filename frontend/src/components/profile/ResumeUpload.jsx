import React, { useState } from 'react';
import { UploadCloud, FileText, CheckCircle2, Download, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const ResumeUpload = ({ currentResumeUrl, originalName, onUpload }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      toast.error('Only PDF documents are accepted');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size cannot exceed 5MB');
      return;
    }

    setSelectedFile(file);
  };

  const handleUploadSubmit = async () => {
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append('resume', selectedFile);

    setIsUploading(true);
    try {
      await onUpload(formData);
      toast.success('Resume uploaded successfully');
      setSelectedFile(null);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to upload resume');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="card space-y-4">
      <h3 className="section-title text-base">Resume Management</h3>
      <p className="text-xs text-gray-500">
        Upload your latest ATS-compliant resume in PDF format (maximum size 5MB).
      </p>

      {/* Current Resume Display */}
      {currentResumeUrl && (
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">
                {originalName || 'Current Resume.pdf'}
              </p>
              <span className="text-xs text-success-600 flex items-center gap-1 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" /> Ready for applications
              </span>
            </div>
          </div>
          <a
            href={currentResumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-xs py-1.5 px-3"
          >
            <Download className="w-3.5 h-3.5" />
            Download
          </a>
        </div>
      )}

      {/* Upload Box */}
      <div className="border-2 border-dashed border-gray-200 hover:border-primary-400 rounded-2xl p-6 text-center cursor-pointer transition-colors bg-white">
        <input
          type="file"
          id="resume-file"
          accept="application/pdf"
          onChange={handleFileChange}
          className="hidden"
        />
        <label htmlFor="resume-file" className="cursor-pointer block">
          <UploadCloud className="w-10 h-10 text-gray-400 mx-auto mb-2" />
          <p className="text-sm font-semibold text-gray-700">
            {selectedFile ? selectedFile.name : 'Click to select or drag and drop your resume'}
          </p>
          <p className="text-xs text-gray-400 mt-1">PDF only, up to 5MB</p>
        </label>
      </div>

      {selectedFile && (
        <button
          type="button"
          onClick={handleUploadSubmit}
          disabled={isUploading}
          className="btn-primary w-full justify-center text-sm"
        >
          {isUploading ? 'Uploading Resume...' : 'Confirm and Upload Resume'}
        </button>
      )}
    </div>
  );
};

export default ResumeUpload;
