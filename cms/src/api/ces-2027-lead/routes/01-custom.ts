/**
 * Custom public routes for CES 2027 landing page leads.
 * - POST /api/ces-2027-leads/submit (public form submission)
 * - GET  /api/ces-2027-leads/export (downloadable CSV export)
 */
export default {
  routes: [
    {
      method: 'POST',
      path: '/ces-2027-leads/submit',
      handler: 'ces-2027-lead.submit',
      config: {
        auth: false,
      },
    },
    {
      method: 'GET',
      path: '/ces-2027-leads/export',
      handler: 'ces-2027-lead.exportCsv',
      config: {
        auth: false,
      },
    },
  ],
};
