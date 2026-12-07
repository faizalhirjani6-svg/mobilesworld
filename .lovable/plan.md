# COD Cart Billing and Receipts

## Goal
Add a complete cash-on-delivery checkout for the existing shop cart, with a saved order and a printable order receipt. Keep the current catalog and its prices; do not add online payment choices.

## User experience
- Add a checkout step to the cart with customer name, phone number, and delivery address.
- Show the cart line items, quantities, subtotal, and total before the customer places the order.
- Make Cash on Delivery the only payment method; show that payment is due when the order arrives.
- On success, show a receipt with an order number, date, customer and delivery details, itemized prices, total, and COD status, plus a print action.
- Do not add shipping charges, taxes, customer accounts, or email delivery because none were specified.

## Safe order handling
- Save orders in Lovable Cloud with row-level security enabled and no direct public table access.
- Submit through a server function that validates customer details and quantities, resolves product names/prices from the shop catalog, and calculates totals on the server. Never trust a browser-supplied price or total.
- Store the COD order and return only the receipt details needed for that order confirmation.

## Technical details
- Add an `orders` table with order number, customer/delivery details, line-item snapshot, subtotal/total, fixed COD payment status, and creation time; grant access only to the server's privileged client.
- Extend the existing cart sheet with checkout and confirmation states, preserving current add/remove behavior and the shop's styling.
- Add focused tests for server-calculated pricing and the COD-only order rule, then verify the checkout and receipt in the preview.
