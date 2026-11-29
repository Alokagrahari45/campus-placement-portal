import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';

const SkillsEditor = ({ skills = [], onChange }) => {
  const [inputValue, setInputValue] = useState('');

  const handleAdd = () => {
    const trimmed = inputValue.trim();
    if (trimmed && !skills.includes(trimmed)) {
      onChange([...skills, trimmed]);
      setInputValue('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  };

  const handleRemove = (skillToRemove) => {
    onChange(skills.filter((s) => s !== skillToRemove));
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Add a technical skill (e.g. React, Docker, Python)..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="input-field text-sm"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="btn-primary flex-shrink-0 text-sm"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary-50 text-primary-700 border border-primary-200/50 rounded-lg text-xs font-semibold"
          >
            {skill}
            <button
              type="button"
              onClick={() => handleRemove(skill)}
              className="text-primary-400 hover:text-primary-700"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </span>
        ))}
        {skills.length === 0 && (
          <p className="text-xs text-gray-400">No skills added yet. Add your core competencies above.</p>
        )}
      </div>
    </div>
  );
};

export default SkillsEditor;
