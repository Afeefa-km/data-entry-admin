import React, { useState } from 'react';
import { Edit2, Trash2, Search, Plus } from 'lucide-react';
import './ProjectManagement.css';

export default function ProjectManagement() {
  const [projects, setProjects] = useState([
    { id: 1, name: '7632458797', startDate: '09:00 AM - 06:00 PM', status: 'In Progress' },
    { id: 2, name: '7349833387', startDate: '09:00 AM - 06:00 PM', status: 'Planning' },
    { id: 3, name: '5678753982', startDate: '09:00 AM - 06:00 PM', status: 'Completed' },
    { id: 4, name: '7298127310', startDate: '09:00 AM - 06:00 PM', status: 'In Progress' },
    { id: 5, name: '2398107327', startDate: '09:00 AM - 06:00 PM', status: 'Planning' },
    { id: 6, name: '2398107327', startDate: '09:00 AM - 06:00 PM', status: 'Completed' },
    { id: 7, name: '2398107327', startDate: '09:00 AM - 06:00 PM', status: 'Planning' },
    { id: 8, name: '2398107327', startDate: '09:00 AM - 06:00 PM', status: 'In Progress' },
    { id: 9, name: '2398107327', startDate: '09:00 AM - 06:00 PM', status: 'In Progress' },
    { id: 10, name: '2398107327', startDate: '09:00 AM - 06:00 PM', status: 'Planning' },
  ]);

  const [projectSearch, setProjectSearch] = useState('');
  const [projectPage, setProjectPage] = useState(1);
  const itemsPerPage = 9;

  // Filtered data
  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(projectSearch.toLowerCase())
  );

  const projectsPaginated = filteredProjects.slice((projectPage - 1) * itemsPerPage, projectPage * itemsPerPage);

  const deleteProject = (id) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const getStatusClass = (status) => {
    switch(status) {
      case 'In Progress':
        return 'status-in-progress';
      case 'Planning':
        return 'status-planning';
      case 'Completed':
        return 'status-completed';
      default:
        return '';
    }
  };

  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);

  return (
    <div className="project-management">
      <div className="project-header">
        <h1 className="project-title">Project Management</h1>
        <p className="project-subtitle">Manage your projects and track progress</p>
      </div>

      <div className="project-controls">
        <div className="search-wrapper">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            placeholder="Search projects..."
            value={projectSearch}
            onChange={(e) => {
              setProjectSearch(e.target.value);
              setProjectPage(1);
            }}
            className="search-input"
          />
        </div>
        <button className="add-project-btn">
          <Plus size={20} /> Add Project
        </button>
      </div>

      <div className="table-container">
        <table className="projects-table">
          <thead>
            <tr>
              <th>Project Reference ID</th>
              <th>Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projectsPaginated.map((project) => (
              <tr key={project.id}>
                <td className="project-name">{project.name}</td>
                <td className="start-date">{project.startDate}</td>
                <td>
                  <span className={`status-badge ${getStatusClass(project.status)}`}>
                    {project.status}
                  </span>
                </td>
                <td>
                  <div className="action-cell">
                    <button className="action-btn edit-btn" title="Edit project">
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => deleteProject(project.id)} 
                      className="action-btn delete-btn"
                      title="Delete project"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination-container">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => setProjectPage(i + 1)}
            className={`pagination-btn ${projectPage === i + 1 ? 'active' : 'inactive'}`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}