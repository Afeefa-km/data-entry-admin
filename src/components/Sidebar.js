import React, { useState, useEffect } from 'react';
import {
  Upload,
  Users,
  Briefcase,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import './Sidebar.css';

export default function Sidebar({ currentPage, setCurrentPage }) {
  // State for expanded menus
  const [expandedMenus, setExpandedMenus] = useState({
    project: false,
    client: false
  });

  // Auto-expand menus based on current page
  useEffect(() => {
    if (currentPage === 'projects') {
      setExpandedMenus(prev => ({ ...prev, project: true }));
    } else if (currentPage === 'clients') {
      setExpandedMenus(prev => ({ ...prev, client: true }));
    }
  }, [currentPage]);

  const toggleMenu = (menu) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menu]: !prev[menu]
    }));
  };

  return (
    <div className="sidebar">
      {/* Upload Data Button */}
      <div className="menu-section">
        <button
          className={`menu-item primary ${currentPage === 'upload' ? 'active' : ''}`}
          onClick={() => setCurrentPage('upload')}
        >
          <Upload size={20} />
          <span>Upload Data</span>
        </button>
      </div>

      <div className="menu-section">
        {/* Project Management */}
        <div className="menu-group">
          <button
            className={`menu-item ${expandedMenus.project ? 'bg-highlight' : ''}`}
            onClick={() => toggleMenu('project')}
          >
            <div className="flex items-center gap-3">
              <Briefcase size={20} />
              <span>Project Management</span>
            </div>
            <ChevronDown size={16} className={`chevron ${expandedMenus.project ? 'rotated' : ''}`} />
          </button>

          {expandedMenus.project && (
            <div className="submenu tree-view">
              <button
                className={`submenu-item ${currentPage === 'projects' ? 'active' : ''}`}
                onClick={() => setCurrentPage('projects')}
              >
                <span>Manage Project</span>
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>

        {/* Client Management */}
        <div className="menu-group">
          <button
            className={`menu-item ${expandedMenus.client ? 'bg-highlight' : ''}`}
            onClick={() => toggleMenu('client')}
          >
            <div className="flex items-center gap-3">
              <Users size={20} />
              <span>Client Management</span>
            </div>
            <ChevronDown size={16} className={`chevron ${expandedMenus.client ? 'rotated' : ''}`} />
          </button>

          {expandedMenus.client && (
            <div className="submenu tree-view">
              <button
                className={`submenu-item ${currentPage === 'clients' ? 'active' : ''}`}
                onClick={() => setCurrentPage('clients')}
              >
                <span>Manage Client</span>
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}