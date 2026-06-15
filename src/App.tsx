import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DraftProvider } from './context/DraftContext';
import { AppShell } from './components/layout/AppShell';
import { HomePage } from './pages/home/HomePage';
import { ApprovalsPage } from './pages/approvals/ApprovalsPage';
import { MyRequestsPage } from './pages/requests/MyRequestsPage';
import { NewItemWizard } from './pages/items/wizard/NewItemWizard';
import { FuturePage } from './pages/shared/FuturePage';
import './styles/globals.css';

export default function App() {
  return (
    <BrowserRouter>
      <DraftProvider>
        <AppShell>
          <Routes>
            <Route path="/"                  element={<HomePage />} />
            <Route path="/items"             element={<Navigate to="/items/new" replace />} />
            <Route path="/items/new/*"       element={<NewItemWizard />} />
            <Route path="/items/audit"       element={<FuturePage title="Item Audit" description="Live audit view against D365 field schema — coming in Phase 3." />} />
            <Route path="/items/modify"      element={<FuturePage title="Modify Item" description="Request modifications to existing master data items." />} />
            <Route path="/items/discontinue" element={<FuturePage title="Discontinue Item" description="Initiate the item discontinuation workflow." />} />
            <Route path="/approvals"         element={<ApprovalsPage />} />
            <Route path="/my-requests"       element={<MyRequestsPage />} />
            <Route path="/vendors"           element={<FuturePage title="Vendors" description="Vendor master data management — planned for a future release." />} />
            <Route path="/customers"         element={<FuturePage title="Customers" description="Customer master data management — planned for a future release." />} />
            <Route path="/mdm-workbench"     element={<FuturePage title="MDM Workbench" description="Advanced MDM tooling and data governance controls." />} />
            <Route path="/admin"             element={<FuturePage title="Admin / Configuration" description="Environment settings, field configuration, and user management." />} />
            <Route path="*"                  element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      </DraftProvider>
    </BrowserRouter>
  );
}
