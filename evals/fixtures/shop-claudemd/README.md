# shop

Small order-processing backend. Four services under `services/`, shared helpers in `lib/`.

- `services/auth`: login and sessions
- `services/billing`: order totals, tax and invoices
- `services/export`: CSV exports written to disk on a schedule
- `services/notify`: transactional email through a queue

Run tests with `npm test`.
