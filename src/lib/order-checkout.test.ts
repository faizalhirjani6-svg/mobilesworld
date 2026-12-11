import { describe, expect, it } from "vitest";
import { prepareCodOrder } from "@/lib/order-checkout";

const validOrder = () => ({
  customerName: "Goku",
  customerPhone: "+91 98765 43210",
  deliveryAddress: "12 Test Street, Surat, Gujarat",
  items: [{ productId: "ubon-powermax", quantity: 2 }],
});

describe("COD order rules", () => {
  it("calculates item and order totals from the shop catalog", () => {
    const order = prepareCodOrder(validOrder());

    expect(order.items[0]?.unitPrice).toBe(1700);
    expect(order.items[0]?.lineTotal).toBe(3400);
    expect(order.subtotal).toBe(3400);
    expect(order.deliveryFee).toBe(0);
    expect(order.total).toBe(3400);
  });

  it("always marks saved orders as cash on delivery with payment due", () => {
    const order = prepareCodOrder(validOrder());

    expect(order.paymentMethod).toBe("cod");
    expect(order.paymentStatus).toBe("due");
    expect(order.orderStatus).toBe("placed");
  });

  it("rejects browser-supplied prices or alternate payment choices", () => {
    expect(() =>
      prepareCodOrder({
        ...validOrder(),
        paymentMethod: "upi",
        items: [{ productId: "ubon-powermax", quantity: 2, price: 1 }],
      }),
    ).toThrow();
  });
});