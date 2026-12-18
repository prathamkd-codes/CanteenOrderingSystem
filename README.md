# Campus Table — DBIT Canteen Ordering System

A responsive MERN application for DBIT’s single campus canteen. Students browse a database-backed menu, build a cart, place pickup orders, receive a sequential daily token and QR code, and see status updates. Staff have a separate, backend-protected operations dashboard with a live order queue, menu availability controls, and a CSV sales report. There is no delivery workflow.

## Stack

- React 18, Vite, React Router, Tailwind CSS, Lucide React
- Node.js, Express, Socket.IO, JWT, bcryptjs, Helmet, request rate limiting
- MongoDB and Mongoose
- Nodemailer for email OTP
- QRCode for pickup QR generation

## Run locally

1. Install Node.js 20.19+.
2. Run `npm install` once.
3. Run `npm run dev`.
4. Open `http://localhost:5173` (the same address works from a phone on the same Wi-Fi using your computer’s LAN IP).

You do not need to install MongoDB for local development. On first launch, the app downloads and starts a one-node MongoDB replica set and stores its files under `data/mongodb`; orders use this replica set for transaction support. The demo menu and staff account are created automatically. Local OTP codes are shown on the sign-in page and printed by the server. Demo staff email: `staff@dbit.local`.

To use an existing MongoDB or Atlas instead, copy `.env.example` to `.env`, set `MONGODB_URI`, and run `npm run seed`. Set SMTP details to deliver OTPs by email. `COLLEGE_EMAIL_DOMAIN` is optional and enforces the portion after `@` when configured.
## Staff account

Staff registration is closed to the public. Set `STAFF_EMAIL` and `STAFF_NAME` in the environment, then run `npm run seed` to provision a verified staff account. Staff sign in separately at `/staff` with email OTP. The optional `POST /api/auth/staff/setup` bootstrap endpoint requires `STAFF_SETUP_KEY` in the `x-setup-key` header; configure a strong one, use it only for trusted setup, and remove it after provisioning.

## Deployment

For a no-cost public demo, deploy this as one Render web service. The service builds the Vite frontend and Express serves `dist` from the same HTTPS origin as the API and Socket.IO. This keeps session cookies and live updates same-origin, including on the free `onrender.com` URL. Use MongoDB Atlas for persistent production data; Render's free filesystem is ephemeral.

1. Push this project to a Git repository, excluding `.env`, `node_modules`, and `data/mongodb`.
2. Create an Atlas database and database user. Copy its connection string into the Render environment variable `MONGODB_URI`.
3. In Render, create a Blueprint from the repository and use the included `render.yaml`, or create a Node web service with build command `npm ci --include=dev && npm run build` and start command `npm start`.
4. Configure `NODE_ENV=production`, `MONGODB_URI`, `JWT_SECRET`, and `OTP_PEPPER`. Render automatically supplies `RENDER_EXTERNAL_URL`, which the app uses as its same-origin URL unless you explicitly set `CLIENT_ORIGIN`. Set separate random values of at least 32 characters for `JWT_SECRET` and `OTP_PEPPER`.
5. For Render Free, configure Resend over HTTPS with `RESEND_API_KEY` and `RESEND_FROM`. Create a Resend sending API key and use a sender address on a verified domain. Render Free blocks common SMTP ports, so SMTP settings are intended for other hosts/local environments. Resend's test sender is restricted to testing and cannot deliver OTPs to all students.
6. Set `STAFF_EMAIL` and `STAFF_NAME`. Run `npm run seed` once against the Atlas database to add the initial menu and staff account.
7. Open the assigned `https://<service>.onrender.com` URL on a phone and verify registration, OTP delivery, student ordering, staff operations, and Socket.IO updates.

The app supports Vercel as a separate frontend host, but a separate frontend and API must use same-site custom subdomains for reliable `SameSite=Lax` session cookies. For a free demo, the single Render service is simpler. Free Render services sleep after inactivity and are intended for hobby projects/previews rather than production availability. Never commit `.env` or put backend secrets in Vercel's frontend variables.

## Email OTP

For Render Free, set `RESEND_API_KEY` and `RESEND_FROM`; the server sends via Resend's HTTPS API. On other hosts, SMTP remains available through `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM`. OTPs are cryptographically generated, HMAC-hashed before storage, expire after five minutes, have a 30-second resend cooldown and five verification attempts, and are cleared after successful use. Login and registration are OTP-only. The signed session is set in an HttpOnly, SameSite=Lax cookie with a 12-hour expiry (Secure is enabled in production). Use HTTPS and same-site frontend/API hosts in production.

## Payments

Pay at counter orders start as `PENDING`; staff marking them collected records payment as `PAID`. Online checkout is implemented with Razorpay Checkout. Set `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET` in the backend; use test mode keys first. Configure the Razorpay webhook URL as `https://YOUR_API_HOST/api/payments/webhook` and subscribe to `payment.captured`, `order.paid`, and `refund.processed`. The server creates Razorpay orders from database prices, reserves stock in a MongoDB transaction, verifies the checkout signature server-side, and finalizes token issuance once. Webhooks are signature-verified and idempotent. Unpaid reservations expire after 15 minutes and return stock. If a captured payment arrives after its reservation expires, the backend starts a Razorpay refund and tracks its status. Never expose the secret or webhook key to the frontend.
## API overview

- `POST /api/auth/register`, `/request-otp`, `/verify-otp`; `GET /api/auth/me`
- `GET /api/menu`
- `POST /api/orders` (requires an `Idempotency-Key` header); `GET /api/orders/mine`, `GET /api/orders/:id`
- `POST /api/payments/create-order`, `/verify`, `/webhook`; `GET /api/staff/orders`, `/summary`, `/reports.csv`
- `PATCH /api/staff/orders/:id/status`; `POST/PATCH /api/staff/menu`
- Socket.IO events `order:new` and `order:updated`

Role checks are applied to staff and student API operations. Stock and prices are re-read from MongoDB during order creation; historical item names and prices are stored on each order. Daily token sequence increments use an atomic MongoDB counter. MongoDB transactions require a replica set (Atlas provides this); use a replica-set enabled local MongoDB for checkout development.

## Security and production checklist

- Replace all example secrets and set SMTP and exact CORS origins.
- Use HTTPS and same-site frontend/API hosts. State-changing cookie routes check the request origin; add a refresh/revocation strategy before public production use.
- Run end-to-end student/staff journeys in a MongoDB replica-set environment with SMTP and Razorpay test credentials, including webhook replay and concurrent stock requests.
- Restrict staff provisioning and remove the setup key after use.
- Add operational monitoring, backups, retention policy, and end-to-end tests in the deployment environment.

## Verification

Run `npm test` for the domain-level validation tests, `npm run build` for the production frontend bundle, and `npm audit --omit=dev` for runtime dependency security. Checkout, database transactions, email delivery and Razorpay webhooks require configured external services and must be exercised in test mode before live deployment.



