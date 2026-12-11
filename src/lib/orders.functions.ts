import { createServerFn } from "@tanstack/react-start";
import { codOrderRequestSchema, prepareCodOrder } from "@/lib/order-checkout";

export const createCodOrder = createServerFn({ method: "POST" })
  .inputValidator((input) => codOrderRequestSchema.parse(input))
  .handler(async ({ data }) => {
    const order = prepareCodOrder(data);
    const dateStamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const randomPart = crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase();
    const orderNumber = `MW-${dateStamp}-${randomPart}`;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: savedOrder, error } = await supabaseAdmin
      .from("orders")
      .insert({
        order_number: orderNumber,
        customer_name: order.customerName,
        customer_phone: order.customerPhone,
        delivery_address: order.deliveryAddress,
        items: order.items,
        subtotal: order.subtotal,
        delivery_fee: order.deliveryFee,
        total: order.total,
        payment_method: order.paymentMethod,
        payment_status: order.paymentStatus,
        order_status: order.orderStatus,
      })
      .select("order_number, created_at, customer_name, customer_phone, delivery_address, subtotal, delivery_fee, total, payment_method, payment_status, order_status")
      .single();

    if (error || !savedOrder) {
      console.error("COD order could not be saved.");
      throw new Error("Order could not be saved.");
    }

    return {
      orderNumber: savedOrder.order_number,
      createdAt: savedOrder.created_at,
      customerName: savedOrder.customer_name,
      customerPhone: savedOrder.customer_phone,
      deliveryAddress: savedOrder.delivery_address,
      items: order.items,
      subtotal: savedOrder.subtotal,
      deliveryFee: savedOrder.delivery_fee,
      total: savedOrder.total,
      paymentMethod: "cod" as const,
      paymentStatus: "due" as const,
      orderStatus: "placed" as const,
    };
  });