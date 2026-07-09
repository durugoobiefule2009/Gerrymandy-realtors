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
  DASHBOARD: '/dashboard',
  MANAGE_PROPERTIES: '/dashboard/properties',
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
