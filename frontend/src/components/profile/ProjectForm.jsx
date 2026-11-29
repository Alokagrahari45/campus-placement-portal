import React, { useState } from 'react';
import { Plus, Trash2, Globe } from 'lucide-react';

const ProjectForm = ({ projects = [], onChange }) => {
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    tech: '',
    link: '',
  });

  const handleAdd = () => {
    if (!newProject.title.trim()) return;

    const formatted = {
      title: newProject.title.trim(),
      description: newProject.description.trim(),
      tech: newProject.tech ? newProject.tech.split(',').map((t) => t.trim()) : [],
      link: newProject.link.trim(),
    };

    onChange([...projects, formatted]);
    setNewProject({ title: '', description: '', tech: '', link: '' });
  };

  const handleRemove = (index) => {
    onChange(projects.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">
      {/* Existing projects list */}
      <div className="space-y-3">
        {projects.map((proj, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl border border-gray-100 bg-gray-50 flex items-start justify-between gap-4"
          >
            <div className="space-y-1">
              <h4 className="font-semibold text-gray-900 text-sm">{proj.title}</h4>
              {proj.description && (
                <p className="text-xs text-gray-500">{proj.description}</p>
              )}
              {proj.tech && proj.tech.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-1">
                  {proj.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 bg-white text-gray-600 rounded text-[10px] border border-gray-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
              {proj.link && (
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-primary-600 hover:underline pt-1"
                >
                  <Globe className="w-3 h-3" /> Project Link
                </a>
              )}
            </div>
            <button
              type="button"
              onClick={() => handleRemove(idx)}
              className="text-gray-400 hover:text-danger-600 p-1 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Add New Project Card */}
      <div className="p-4 rounded-xl border border-dashed border-gray-200 bg-white space-y-3">
        <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
          Add Project
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="Project Title"
            value={newProject.title}
            onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
            className="input-field text-xs"
          />
          <input
            type="text"
            placeholder="Tech Stack (comma separated: React, Node)"
            value={newProject.tech}
            onChange={(e) => setNewProject({ ...newProject, tech: e.target.value })}
            className="input-field text-xs"
          />
        </div>
        <input
          type="text"
          placeholder="GitHub / Live Demo URL"
          value={newProject.link}
          onChange={(e) => setNewProject({ ...newProject, link: e.target.value })}
          className="input-field text-xs"
        />
        <textarea
          rows={2}
          placeholder="Brief description of project outcomes and features..."
          value={newProject.description}
          onChange={(e) =>
            setNewProject({ ...newProject, description: e.target.value })
          }
          className="input-field text-xs"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="btn-secondary text-xs w-full justify-center"
        >
          <Plus className="w-3.5 h-3.5" /> Add Project to Profile
        </button>
      </div>
    </div>
  );
};

export default ProjectForm;
