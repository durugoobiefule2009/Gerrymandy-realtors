export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  SERVICES: '/services',
  PROPERTIES: '/properties',
  PROPERTY_DETAILS: '/properties/:id',
  CONTACT: '/contact',
  PRIVACY: '/privacy',
  TERMS: '/terms',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  MANAGE_PROPERTIES: '/dashboard/properties',
  CREATE_PROPERTY: '/dashboard/properties/new',
  EDIT_PROPERTY: '/dashboard/properties/:id/edit',
  MANAGE_LEADS: '/dashboard/leads',
  ANALYTICS: '/dashboard/analytics',
  COMPANY_SETTINGS: '/dashboard/settings',
  UNAUTHORIZED: '/unauthorized',
};

export const NAV_LINKS = [
  { label: 'Home', to: ROUTES.HOME },
  { label: 'Properties', to: ROUTES.PROPERTIES },
  { label: 'About', to: ROUTES.ABOUT },
  { label: 'Services', to: ROUTES.SERVICES },
  { label: 'Contact', to: ROUTES.CONTACT },
];
