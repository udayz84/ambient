import { factories } from '@strapi/strapi';

/**
 * Core CRUD router for CES 2027 Leads (protected by default in Strapi Admin).
 * Public submission and CSV export are handled by `routes/custom.ts`.
 */
export default factories.createCoreRouter('api::ces-2027-lead.ces-2027-lead');
