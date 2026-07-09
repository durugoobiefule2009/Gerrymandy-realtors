import About from '../pages/About/About.jsx';
import Analytics from '../pages/Analytics/Analytics.jsx';
import CompanySettings from '../pages/CompanySettings/CompanySettings.jsx';
import Contact from '../pages/Contact/Contact.jsx';
import CreateProperty from '../pages/CreateProperty/CreateProperty.jsx';
import Dashboard from '../pages/Dashboard/Dashboard.jsx';
import EditProperty from '../pages/EditProperty/EditProperty.jsx';
import Home from '../pages/Home/Home.jsx';
import Login from '../pages/Login/Login.jsx';
import ManageLeads from '../pages/ManageLeads/ManageLeads.jsx';
import ManageProperties from '../pages/ManageProperties/ManageProperties.jsx';
import NotFound from '../pages/NotFound/NotFound.jsx';
import Privacy from '../pages/Privacy/Privacy.jsx';
import Properties from '../pages/Properties/Properties.jsx';
import PropertyDetails from '../pages/PropertyDetails/PropertyDetails.jsx';
import Services from '../pages/Services/Services.jsx';
import Terms from '../pages/Terms/Terms.jsx';
import Unauthorized from '../pages/Unauthorized/Unauthorized.jsx';
import DashboardLayout from '../components/layout/DashboardLayout.jsx';
import MainLayout from '../components/layout/MainLayout.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import { ROUTES } from '../constants/routes.js';
import { Route, Routes } from 'react-router-dom';

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={ROUTES.HOME} element={<Home />} />
        <Route path={ROUTES.ABOUT} element={<About />} />
        <Route path={ROUTES.SERVICES} element={<Services />} />
        <Route path={ROUTES.PROPERTIES} element={<Properties />} />
        <Route path="/properties/:id" element={<PropertyDetails />} />
        <Route path={ROUTES.CONTACT} element={<Contact />} />
        <Route path={ROUTES.PRIVACY} element={<Privacy />} />
        <Route path={ROUTES.TERMS} element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.UNAUTHORIZED} element={<Unauthorized />} />

      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
        <Route path={ROUTES.MANAGE_PROPERTIES} element={<ManageProperties />} />
        <Route path={ROUTES.CREATE_PROPERTY} element={<CreateProperty />} />
        <Route path={ROUTES.EDIT_PROPERTY} element={<EditProperty />} />
        <Route path={ROUTES.MANAGE_LEADS} element={<ManageLeads />} />
        <Route path={ROUTES.ANALYTICS} element={<Analytics />} />
        <Route path={ROUTES.COMPANY_SETTINGS} element={<CompanySettings />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
