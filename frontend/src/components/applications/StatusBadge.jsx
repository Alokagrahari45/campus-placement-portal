import React from 'react';
import Badge from '../common/Badge';
import { STATUS_COLORS, STATUS_LABELS } from '../../utils/constants';

const StatusBadge = ({ status }) => {
  const variant = STATUS_COLORS[status] || 'default';
  const label = STATUS_LABELS[status] || status;

  return (
    <Badge variant={variant} size="sm">
      <span className="capitalize">{label}</span>
    </Badge>
  );
};

export default StatusBadge;
