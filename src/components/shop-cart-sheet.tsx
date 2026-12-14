import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Banknote,
  Check,
  Minus,
  Plus,
  Printer,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import type { CartLine } from "@/hooks/use-cart";
import { playAddToCartSound, playRemoveFromCartSound } from "@/lib/cart-sound";
import { codOrderRequestSchema, type CodReceipt } from "@/lib/order-checkout";
import { createCodOrder } from "@/lib/orders.functions";
import { formatPrice } from "@/lib/shop-products";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type CartView = "cart" | "checkout" | "receipt";

export function ShopCartSheet({
  lines,
  itemCount,
  subtotal,
  onSetQuantity,
  onClearCart,
}: {
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
  onSetQuantity: (id: string, quantity: number) => void;
  onClearCart: () => void;
}) {
  const [view, setView] = useState<CartView>("cart");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<CodReceipt | null>(null);
  const submitOrder = createCodOrder;

  const handleCheckout = () => {
    setFormError("");
    setView("checkout");
  };

  const handlePlaceOrder = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");

    const result = codOrderRequestSchema.safeParse({
      customerName,
      customerPhone,
      deliveryAddress,
      items: lines.map(({ product, quantity }) => ({ productId: product.id, quantity })),
    });

    if (!result.success) {
      setFormError(result.error.issues[0]?.message ?? "Check your details and try again.");
      return;
    }

    setIsSubmitting(true);
    try {
      const savedReceipt = await submitOrder({ data: result.data });
      setReceipt(savedReceipt);
      setView("receipt");
      onClearCart();
    } catch {
      setFormError("We couldn’t save your order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const startNewOrder = () => {
    setReceipt(null);
    setCustomerName("");
    setCustomerPhone("");
    setDeliveryAddress("");
    setFormError("");
    setView("cart");
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" className="gap-2" data-cart-trigger>
          <ShoppingBag className="h-4 w-4" aria-hidden />
          Cart (<span key={itemCount} className="count-pop">{itemCount}</span>)
        </Button>
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col overflow-y-auto sm:max-w-md">
        {view === "receipt" && receipt ? (
          <>
            <SheetHeader>
              <SheetTitle>Order received</SheetTitle>
              <SheetDescription>Your Cash on Delivery order has been saved.</SheetDescription>
            </SheetHeader>
            <section className="receipt-print-area mt-6 flex-1" aria-label="Order receipt">
              <div className="flex items-start justify-between gap-4 border-b pb-5">
                <div>
                  <p className="font-display text-sm font-black uppercase">Mobile World</p>
                  <h2 className="mt-3 text-xl font-bold">Order receipt</h2>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center border border-primary text-primary" aria-hidden>
                  <Check className="h-5 w-5" />
                </span>
              </div>

              <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-3 border-b py-5 text-sm">
                <dt className="text-muted-foreground">Order number</dt>
                <dd className="break-all text-right font-semibold">{receipt.orderNumber}</dd>
                <dt className="text-muted-foreground">Placed</dt>
                <dd className="text-right">{new Date(receipt.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</dd>
                <dt className="text-muted-foreground">Customer</dt>
                <dd className="break-words text-right font-semibold">{receipt.customerName}</dd>
                <dt className="text-muted-foreground">Phone</dt>
                <dd className="text-right">{receipt.customerPhone}</dd>
                <dt className="text-muted-foreground">Deliver to</dt>
                <dd className="max-w-[13rem] justify-self-end break-words text-right">{receipt.deliveryAddress}</dd>
              </dl>

              <div className="border-b py-5">
                <h3 className="text-sm font-bold uppercase">Items</h3>
                <ul className="mt-4 space-y-4">
                  {receipt.items.map((item) => (
                    <li key={item.productId} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 text-sm">
                      <span className="min-w-0 break-words">
                        {item.name}<span className="ml-2 text-muted-foreground">× {item.quantity}</span>
                      </span>
                      <span className="whitespace-nowrap font-semibold">{formatPrice(item.lineTotal)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="space-y-3 border-b py-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Subtotal</dt>
                  <dd>{formatPrice(receipt.subtotal)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Delivery</dt>
                  <dd>Free</dd>
                </div>
                <div className="flex justify-between gap-4 pt-1 text-base font-bold">
                  <dt>Total due on delivery</dt>
                  <dd>{formatPrice(receipt.total)}</dd>
                </div>
              </dl>

              <div className="flex items-start gap-3 py-5 text-sm">
                <Banknote className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <p>Cash on Delivery <span className="block text-muted-foreground">Payment is due when your order arrives.</span></p>
              </div>
            </section>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <Button variant="outline" className="gap-2" onClick={() => window.print()}>
                <Printer className="h-4 w-4" aria-hidden />
                Print receipt
              </Button>
              <Button onClick={startNewOrder}>New order</Button>
            </div>
          </>
        ) : view === "checkout" ? (
          <>
            <SheetHeader>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="-ml-3 w-fit gap-2 px-2"
                onClick={() => { setFormError(""); setView("cart"); }}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
                Back to cart
              </Button>
              <SheetTitle>Delivery details</SheetTitle>
              <SheetDescription>Enter where your order should be delivered.</SheetDescription>
            </SheetHeader>

            <form className="mt-6 flex flex-1 flex-col" onSubmit={handlePlaceOrder}>
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="checkout-name">Full name</Label>
                  <Input
                    id="checkout-name"
                    name="name"
                    autoComplete="name"
                    required
                    minLength={2}
                    maxLength={100}
                    value={customerName}
                    onChange={(event) => setCustomerName(event.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="checkout-phone">Phone number</Label>
                  <Input
                    id="checkout-phone"
                    name="tel"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    pattern="\+?[0-9\s()-]+"
                    minLength={10}
                    maxLength={20}
                    required
                    value={customerPhone}
                    onChange={(event) => setCustomerPhone(event.target.value)}
                    aria-describedby="checkout-phone-note"
                  />
                  <p id="checkout-phone-note" className="text-xs text-muted-foreground">Use a number with 10–15 digits.</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="checkout-address">Delivery address</Label>
                  <Textarea
                    id="checkout-address"
                    name="address"
                    autoComplete="street-address"
                    required
                    minLength={10}
                    maxLength={500}
                    rows={4}
                    value={deliveryAddress}
                    onChange={(event) => setDeliveryAddress(event.target.value)}
                  />
                </div>
              </div>

              <div className="mt-6 border-y py-5">
                <div className="flex items-start gap-3">
                  <Banknote className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  <div>
                    <p className="font-semibold">Cash on Delivery</p>
                    <p className="mt-1 text-sm text-muted-foreground">Pay {formatPrice(subtotal)} when your order arrives. Delivery is free.</p>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-5">
                <div className="mb-4 flex justify-between text-base font-bold">
                  <span>Total due on delivery</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {formError ? <p className="mb-3 text-sm text-destructive" role="alert">{formError}</p> : null}
                <Button type="submit" className="w-full" disabled={isSubmitting || lines.length === 0}>
                  {isSubmitting ? "Saving order…" : "Place COD order"}
                </Button>
              </div>
            </form>
          </>
        ) : (
          <>
            <SheetHeader>
              <SheetTitle>Your cart</SheetTitle>
              <SheetDescription>
                {itemCount === 0 ? "Nothing added yet." : `${itemCount} ${itemCount === 1 ? "item" : "items"} in your cart.`}
              </SheetDescription>
            </SheetHeader>

            {lines.length === 0 ? (
              <p className="mt-8 text-sm text-muted-foreground">
                Your cart is empty. Add an item from the shop and it will appear here.
              </p>
            ) : (
              <>
                <ul className="mt-6 flex-1 divide-y overflow-y-auto">
                  {lines.map(({ product, quantity }) => (
                    <li key={product.id} className="flex items-center gap-3 py-4">
                      <div className="product-stage h-14 w-14 shrink-0 overflow-hidden">
                        <img src={product.image} alt="" className="h-full w-full object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="break-words text-sm font-semibold">{product.name}</p>
                        <p className="text-sm text-muted-foreground">{formatPrice(product.price)} each</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          size="icon"
                          variant="outline"
                          aria-label={`Decrease quantity of ${product.name}`}
                          onClick={() => {
                            onSetQuantity(product.id, quantity - 1);
                            playRemoveFromCartSound();
                          }}
                        >
                          <Minus className="h-4 w-4" aria-hidden />
                        </Button>
                        <span className="w-6 text-center text-sm font-semibold" aria-live="polite">{quantity}</span>
                        <Button
                          size="icon"
                          variant="outline"
                          aria-label={`Increase quantity of ${product.name}`}
                          onClick={() => {
                            onSetQuantity(product.id, quantity + 1);
                            playAddToCartSound();
                          }}
                        >
                          <Plus className="h-4 w-4" aria-hidden />
                        </Button>
                      </div>
                      <Button
                        size="icon"
                        variant="ghost"
                        aria-label={`Remove ${product.name} from cart`}
                        onClick={() => {
                          onSetQuantity(product.id, 0);
                          playRemoveFromCartSound();
                        }}
                      >
                        <Trash2 className="h-4 w-4" aria-hidden />
                      </Button>
                    </li>
                  ))}
                </ul>
                <div className="border-t pt-4">
                  <div className="flex items-center justify-between text-sm font-semibold">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">Free delivery · Pay by Cash on Delivery</p>
                  <Button className="mt-5 w-full" onClick={handleCheckout}>
                    Continue to checkout
                  </Button>
                </div>
              </>
            )}
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}