import React from 'react';
import { Mail, Phone, BookOpen, GraduationCap, Award, ExternalLink } from 'lucide-react';
import Avatar from '../common/Avatar';
import Badge from '../common/Badge';

const ProfileCard = ({ user, profile }) => {
  return (
    <div className="card space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
        <Avatar name={user?.name} size="xl" />
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
          <p className="text-xs text-gray-500 font-mono">
            Reg No: {profile?.registrationNumber || 'Not Set'}
          </p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-1">
            <Badge variant="purple" size="sm">
              {profile?.branch || 'Engineering'}
            </Badge>
            <Badge variant="info" size="sm">
              CGPA: {profile?.cgpa ? profile.cgpa.toFixed(2) : '0.00'}
            </Badge>
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-gray-100 text-xs">
        <div className="flex items-center gap-2 text-gray-600">
          <Mail className="w-4 h-4 text-gray-400" />
          <span className="truncate">{user?.email}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Phone className="w-4 h-4 text-gray-400" />
          <span>{profile?.phone || 'No phone added'}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <GraduationCap className="w-4 h-4 text-gray-400" />
          <span>Graduation: {profile?.graduationYear || 'N/A'}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <BookOpen className="w-4 h-4 text-gray-400" />
          <span>Semester: {profile?.currentSemester || 'N/A'}</span>
        </div>
      </div>

      {/* External Links */}
      {(profile?.linkedinUrl || profile?.githubUrl) && (
        <div className="flex gap-2 pt-2">
          {profile?.linkedinUrl && (
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs py-1.5 px-3"
            >
              <ExternalLink className="w-3.5 h-3.5" /> LinkedIn
            </a>
          )}
          {profile?.githubUrl && (
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs py-1.5 px-3"
            >
              <ExternalLink className="w-3.5 h-3.5" /> GitHub
            </a>
          )}
        </div>
      )}
    </div>
  );
};

export default ProfileCard;
