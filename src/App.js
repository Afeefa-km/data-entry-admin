// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import Login from "./Pages/Login";
// import SidebarLayout from "./components/Sidebar";
// import ClientManagement from "./Pages/ClientManagement";
// import ProjectManagement from "./Pages/ProjectManagement";
// import DataUpload from "./Pages/DataUpload";

// export default function App() {
//   return (
//     <Router>
//       <Routes>
//         {/* Default route → login */}
//         <Route path="/" element={<Navigate to="/login" />} />

//         {/* Login */}
//         <Route path="/login" element={<Login />} />

//         {/* Layout with sidebar */}
//         <Route path="/" element={<SidebarLayout />}>
//           <Route path="clients" element={<ClientManagement />} />
//           <Route path="projects" element={<ProjectManagement />} />
//           <Route path="upload" element={<DataUpload />} />
//         </Route>

//         {/* Invalid URL → go back to login */}
//         <Route path="*" element={<Navigate to="/login" />} />
//       </Routes>
//     </Router>
//   );
// }



import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ClientManagement from './Pages/ClientManagement';
import ProjectManagement from './Pages/ProjectManagement';
import DataUpload from './Pages/DataUpload';

export default function App() {
  const [currentPage, setCurrentPage] = useState('clients');

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      <div className="flex-1 flex flex-col">
        {currentPage === 'dashboard' && <div className="p-8"><h1>Dashboard</h1><p>Welcome to the dashboard.</p></div>}
        {currentPage === 'clients' && <ClientManagement setCurrentPage={setCurrentPage} />}
        {currentPage === 'posts' && <div className="p-8"><h1>Posts</h1><p>Manage your posts here.</p></div>}
        {currentPage === 'schedules' && <div className="p-8"><h1>Schedules</h1><p>Manage your schedules here.</p></div>}
        {currentPage === 'refunds' && <div className="p-8"><h1>Refunds</h1><p>Manage refunds here.</p></div>}
        {currentPage === 'projects' && <ProjectManagement setCurrentPage={setCurrentPage} />}
        {currentPage === 'upload' && <DataUpload setCurrentPage={setCurrentPage} />}
      </div>
    </div>
  );
}
