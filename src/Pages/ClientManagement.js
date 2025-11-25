import React, { useState } from 'react';
import { Edit2, Trash2, Search, Plus } from 'lucide-react';
import './ClientManagement.css';

export default function ClientManagement({ setCurrentPage}) {
  const [clients, setClients] = useState([
    { id: 1, name: 'Tech Corp', email: 'contact@techcorp.com', contact: '9876543210', status: 'Active', plan: 'Premium', projects: 12 },
    { id: 2, name: 'Global Solutions', email: 'info@global.com', contact: '9876543211', status: 'Active', plan: 'Standard', projects: 8 },
    { id: 3, name: 'Digital Ventures', email: 'hello@digital.com', contact: '9876543212', status: 'Inactive', plan: 'Basic', projects: 5 },
    { id: 4, name: 'Innovation Labs', email: 'contact@innovlabs.com', contact: '9876543213', status: 'Active', plan: 'Enterprise', projects: 20 },
    { id: 5, name: 'Future Systems', email: 'hello@future.com', contact: '9876543214', status: 'Active', plan: 'Standard', projects: 7 },
  ]);

  const [clientSearch, setClientSearch] = useState('');
  const [clientPage, setClientPage] = useState(1);
  const itemsPerPage = 5;

  const filteredClients = clients.filter(c =>
    c.name.toLowerCase().includes(clientSearch.toLowerCase()) ||
    c.email.toLowerCase().includes(clientSearch.toLowerCase())
  );

  const clientsPaginated = filteredClients.slice((clientPage - 1) * itemsPerPage, clientPage * itemsPerPage);

  const deleteClient = (id) => {
    setClients(clients.filter(c => c.id !== id));
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Active':
        return 'status-active';
      case 'Inactive':
        return 'status-inactive';
      default:
        return '';
    }
  };

  const totalPages = Math.ceil(filteredClients.length / itemsPerPage);

  return (
    <div className="client-management">
      <div className="client-header">
        <h1 className="client-title">Client Management</h1>
        <p className="client-subtitle">Manage and organize your clients</p>
      </div>

      <div className="client-controls">
        <div className="search-wrapper">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            placeholder="Search clients..."
            value={clientSearch}
            onChange={(e) => {
              setClientSearch(e.target.value);
              setClientPage(1);
            }}
            className="search-input"
          />
        </div>

        <button className="add-client-btn">
          <Plus size={20} /> Add Client
        </button>
      </div>

      <div className="table-container">
        <table className="clients-table">
          <thead>
            <tr>
              <th>Client Name</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Plan</th>
              <th>No. of Projects</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {clientsPaginated.map((client) => (
              <tr key={client.id}>
                <td className="client-name">{client.name}</td>
                <td className="client-email">{client.email}</td>
                <td className="client-contact">{client.contact}</td>
                <td>{client.plan}</td>
                <td>{client.projects}</td>
                <td>
                  <span className={`status-badge ${getStatusClass(client.status)}`}>
                    {client.status}
                  </span>
                </td>
                <td>
                  <div className="action-cell">
                    <button className="action-btn edit-btn" title="Edit client">
                      <Edit2 size={18} />
                    </button>

                    <button
                      onClick={() => deleteClient(client.id)}
                      className="action-btn delete-btn"
                      title="Delete client"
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
            onClick={() => setClientPage(i + 1)}
            className={`pagination-btn ${clientPage === i + 1 ? 'active' : 'inactive'}`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
