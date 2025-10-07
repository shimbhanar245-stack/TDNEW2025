import React from 'react';
import { createRoot } from 'react-dom/client';

// Placeholder for the new admin dashboard
const AdminDashboardPlaceholder = () => {
    return (
        <div>
            <h1>Admin Dashboard</h1>
            <p>New dashboard coming soon!</p>
        </div>
    );
};

const container = document.getElementById('admin-dashboard');
if (container) {
    const root = createRoot(container);
    root.render(<AdminDashboardPlaceholder />);
}
