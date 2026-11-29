import { format, formatDistanceToNow, isAfter } from 'date-fns';

export const formatDate = (date, fmt = 'MMM dd, yyyy') => {
  if (!date) return 'N/A';
  return format(new Date(date), fmt);
};

export const formatDatetime = (date) => {
  if (!date) return 'N/A';
  return format(new Date(date), 'MMM dd, yyyy hh:mm a');
};

export const timeAgo = (date) => {
  if (!date) return '';
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

export const isExpired = (date) => {
  if (!date) return false;
  return !isAfter(new Date(date), new Date());
};

export const daysUntil = (date) => {
  if (!date) return 0;
  const diff = new Date(date) - new Date();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

export const formatSalary = (min, max, currency = '₹') => {
  if (!min && !max) return 'Not Disclosed';
  const fmt = (n) => {
    if (n >= 100000) return `${(n / 100000).toFixed(1)}L`;
    if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
    return n;
  };
  if (min && max) return `${currency}${fmt(min)} - ${currency}${fmt(max)}`;
  if (min) return `${currency}${fmt(min)}+`;
  return `Up to ${currency}${fmt(max)}`;
};

export const formatStipend = (amount, period = 'month') => {
  if (!amount) return 'Unpaid';
  return `₹${amount.toLocaleString()}/${period}`;
};

export const getInitials = (name) => {
  if (!name) return '??';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

export const truncate = (str, len = 100) => {
  if (!str || str.length <= len) return str;
  return str.slice(0, len) + '...';
};

export const slugify = (str) => {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const downloadBlob = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

export const getRoleDashboard = (role) => {
  const map = {
    student: '/student/dashboard',
    recruiter: '/recruiter/dashboard',
    placement_officer: '/placement/dashboard',
    admin: '/admin/dashboard',
  };
  return map[role] || '/';
};

export const classNames = (...classes) => classes.filter(Boolean).join(' ');

export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).replace(/_/g, ' ');
};
