import React from 'react';
import Badge from '../common/Badge';

const EligibilityBadge = ({ eligible, reasons = [] }) => {
  if (eligible) {
    return (
      <Badge variant="success" size="sm">
        <span className="w-1.5 h-1.5 rounded-full bg-success-500 mr-1" />
        Eligible to Apply
      </Badge>
    );
  }

  return (
    <div className="group relative inline-block">
      <Badge variant="danger" size="sm">
        <span className="w-1.5 h-1.5 rounded-full bg-danger-500 mr-1" />
        Not Eligible ({reasons.length})
      </Badge>
      {reasons.length > 0 && (
        <div className="absolute left-0 bottom-full mb-2 hidden group-hover:block z-30 w-64 p-3 bg-gray-900 text-white text-xs rounded-xl shadow-xl pointer-events-none">
          <p className="font-semibold mb-1 text-red-300">Ineligibility reasons:</p>
          <ul className="list-disc pl-4 space-y-1 text-gray-300">
            {reasons.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default EligibilityBadge;
