import { z } from "zod";
import { SHOP_PRODUCTS } from "@/lib/shop-products";

const productIds = new Set(SHOP_PRODUCTS.map((product) => product.id));

const orderLineSchema = z
  .object({
    productId: z.string().min(1).max(80).refine((id) => productIds.has(id), "Choose a current shop product."),
    quantity: z.number().int().min(1).max(99),
  })
  .strict();

export const codOrderRequestSchema = z
  .object({
    customerName: z.string().trim().min(2).max(100),
    customerPhone: z
      .string()
      .trim()
      .min(10)
      .max(20)
      .regex(/^\+?[0-9\s()-]+$/)
      .refine((phone) => {
        const digitCount = phone.replace(/\D/g, "").length;
        return digitCount >= 10 && digitCount <= 15;
      }, "Enter a valid phone number."),
    deliveryAddress: z.string().trim().min(10).max(500),
    items: z.array(orderLineSchema).min(1).max(SHOP_PRODUCTS.length),
  })
  .strict()
  .superRefine(({ items }, context) => {
    const seen = new Set<string>();
    items.forEach((item, index) => {
      if (seen.has(item.productId)) {
        context.addIssue({
          code: "custom",
          path: ["items", index, "productId"],
          message: "Each product must appear only once.",
        });
      }
      seen.add(item.productId);
    });
  });

export type PricedOrderItem = {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export type PreparedCodOrder = {
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  items: PricedOrderItem[];
  subtotal: number;
  deliveryFee: 0;
  total: number;
  paymentMethod: "cod";
  paymentStatus: "due";
  orderStatus: "placed";
};

export type CodReceipt = PreparedCodOrder & {
  orderNumber: string;
  createdAt: string;
};

export function prepareCodOrder(input: unknown): PreparedCodOrder {
  const validated = codOrderRequestSchema.parse(input);
  const products = new Map(SHOP_PRODUCTS.map((product) => [product.id, product]));
  const items: PricedOrderItem[] = [];

  for (const line of validated.items) {
    const product = products.get(line.productId);
    if (!product) {
      throw new Error("A selected product is no longer available.");
    }
    items.push({
      productId: product.id,
      name: product.name,
      quantity: line.quantity,
      unitPrice: product.price,
      lineTotal: product.price * line.quantity,
    });
  }

  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);

  return {
    customerName: validated.customerName,
    customerPhone: validated.customerPhone,
    deliveryAddress: validated.deliveryAddress,
    items,
    subtotal,
    deliveryFee: 0,
    total: subtotal,
    paymentMethod: "cod",
    paymentStatus: "due",
    orderStatus: "placed",
  };
}