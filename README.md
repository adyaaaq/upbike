# UP Bike Mongolia — e-commerce demo

A separate Vue 3 / Vite / JavaScript storefront and admin panel concept for UP Bike Mongolia. The design uses coral-orange, deep teal and light studio photography. All products, prices, inventory, order records, analytics, delivery settings, payment options and proposed events are fictional demonstration data, not verified UP Bike inventory or policies. The photos were generated for the concept and are not actual store products. The official social links were supplied by the requester.

## Run locally
```bash
npm install
npm run dev
```

- Storefront: `/#/`
- Admin: `/#/admin`
- Data: `src/data.json`
- Coupon demo: `UP10`

## Vercel setup
Import the folder as a Vite project. Install: `npm install`; build: `npm run build`; output directory: `dist`. No environment variables are required for the demo. Hash routes do not require a server rewrite.

## Demo behavior
Product filtering, search, sorting, wishlist, cart quantity, coupons, dynamic payment conditions and fees, checkout, order tracking, admin product/category/order/customer/payment/coupon/event/news management, local view analytics and JSON export/reset. Browser changes persist in localStorage and do not write the JSON fixture. The two stores use distinct localStorage keys.

## Before public launch
Connect a backend, authentication/authorization for admin access, a shared database, verified payment gateway/webhooks, server-side validation and atomic stock changes, shipping integration, privacy controls and real store details. Do not enter real customer or payment information in this demo. Admin is intentionally accessible for the demonstration.
