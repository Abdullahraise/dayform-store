# DAYFORM — E-Commerce Checkout Flow

A responsive 5-screen shopping flow built for the Quickeee Software Development Intern Engineering Assignment: **Product Listing → Bag → Coupons → Checkout & Payment → Order Success**.

## Live Demo & Links
- **Live Site:** https://dayform-store-roan.vercel.app/
- **Repository:** https://github.com/Abdullahraise/dayform-store
- **Demo Video:** <PASTE_VIDEO_LINK_HERE>

## Tech Stack
- **Framework:** React 19 + Vite 8
- **Routing:** React Router DOM 7
- **Icons:** Lucide React
- **State & Persistence:** React Context (`StoreProvider`, `storeContext`, `useStore`) synced to `localStorage` and `sessionStorage`
- **Styling:** Custom responsive CSS (360px mobile to 1440px desktop)

## Features Built
1. **Product Listing (`/`):** 12 products with brand, category, INR price/MRP, discount %, sorting (featured, price low/high, discount), category & max-price filters, on-card size selector, live bag count, loading skeletons, and empty state.
2. **Shopping Bag (`/cart`):** In-bag size switching (merges duplicates), quantity steppers, remove button, full price breakdown (MRP, product discount, coupon discount, free delivery above ₹999 / ₹49 otherwise), savings banner, coupon input, and empty state.
3. **Coupons (`/coupons`):** 5 coupons (flat & percentage with caps) split into **Available** and **Unavailable** sections with exact unlock/expiry reasons, copy-to-clipboard, and one-click apply returning to the bag.
4. **Checkout & Payment (`/checkout`):** Mocked saved address with toggle to add a new address, sticky order summary, UPI (Google Pay, PhonePe, Paytm quick picks + validation), Card (grouped 4s, Visa/Mastercard/RuPay detection, MM/YY, CVV), Net Banking (quick picks + full list), COD (under ₹5,000), disabled Pay button until valid, and processing state blocking double taps.
5. **Order Success (`/success`):** Animated confirmation, order ID, amount paid, payment method, timestamp, item summary, estimated delivery, and clean cart clearing.

## Setup & Run Locally
```bash
git clone [https://github.com/Abdullahraise/dayform-store.git](https://github.com/Abdullahraise/dayform-store.git)
cd dayform-store
npm install
npm run dev
