import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout.jsx';
import DashboardLayout from '../components/layout/DashboardLayout.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import { ROUTES } from '../constants/routes.js';

// Route-level code splitting (Task 11). Each page becomes its own chunk so the
// initial bundle only loads the shell + the landing route.
const Home = lazy(() => import('../pages/Home/Home.jsx'));
const About = lazy(() => import('../pages/About/About.jsx'));
const Services = lazy(() => import('../pages/Services/Services.jsx'));
const Properties = lazy(() => import('../pages/Properties/Properties.jsx'));
const PropertyDetails = lazy(() => import('../pages/PropertyDetails/PropertyDetails.jsx'));
const Contact = lazy(() => import('../pages/Contact/Contact.jsx'));
const Privacy = lazy(() => import('../pages/Privacy/Privacy.jsx'));
const Terms = lazy(() => import('../pages/Terms/Terms.jsx'));
const NotFound = lazy(() => import('../pages/NotFound/NotFound.jsx'));

const Login = lazy(() => import('../pages/Login/Login.jsx'));
const Register = lazy(() => import('../pages/Register/Register.jsx'));
const Unauthorized = lazy(() => import('../pages/Unauthorized/Unauthorized.jsx'));

const Dashboard = lazy(() => import('../pages/Dashboard/Dashboard.jsx'));
const ManageProperties = lazy(() => import('../pages/ManageProperties/ManageProperties.jsx'));
const CreateProperty = lazy(() => import('../pages/CreateProperty/CreateProperty.jsx'));
const EditProperty = lazy(() => import('../pages/EditProperty/EditProperty.jsx'));
const ManageLeads = lazy(() => import('../pages/ManageLeads/ManageLeads.jsx'));
const Analytics = lazy(() => import('../pages/Analytics/Analytics.jsx'));
const CompanySettings = lazy(() => import('../pages/CompanySettings/CompanySettings.jsx'));

function PageFallback() {
  return (
    <div className="page-loading">
      <LoadingSpinner label="Loading..." />
    </div>
  );
}

function AppRoutes() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={ROUTES.HOME} element={<Home />} />
          <Route path={ROUTES.ABOUT} element={<About />} />
          <Route path={ROUTES.SERVICES} element={<Services />} />
          <Route path={ROUTES.PROPERTIES} element={<Properties />} />
          <Route path={ROUTES.PROPERTY_DETAILS} element={<PropertyDetails />} />
          <Route path={ROUTES.CONTACT} element={<Contact />} />
          <Route path={ROUTES.PRIVACY} element={<Privacy />} />
          <Route path={ROUTES.TERMS} element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.REGISTER} element={<Register />} />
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
    </Suspense>
  );
}

export default AppRoutes;
