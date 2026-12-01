import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Header, Footer, Reveal } from "@/components/site";
import { ShopCartSheet } from "@/components/shop-cart-sheet";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { playAddToCartSound, playRemoveFromCartSound } from "@/lib/cart-sound";
import { SHOP_PRODUCTS, formatPrice, type ShopProduct } from "@/lib/shop-products";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop | Mobile World" },
      { name: "description", content: "Browse earbuds, headphones, chargers and accessories at Mobile World." },
      { property: "og:title", content: "Shop | Mobile World" },
      { property: "og:description", content: "Earbuds, headphones, chargers and accessories at Mobile World." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ShopPage,
});

function ProductCard({
  product,
  quantity,
  onAdd,
  onRemove,
}: {
  product: ShopProduct;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}) {
  const [flash, setFlash] = useState(0);
  const add = () => {
    onAdd();
    setFlash((n) => n + 1);
  };

  return (
    <div className="flex w-full">
      <article
        className={`flex w-full flex-col rounded-2xl border bg-black p-2 text-card-foreground transition-colors duration-300 ${
          quantity > 0 ? "border-accent/50" : "border-white/10 hover:border-primary/40"
        }`}
      >
        <div className="product-stage aspect-square w-full overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            width={640}
            height={640}
            loading="lazy"
            decoding="async"
            className="product-shine h-full w-full object-cover"
          />
          <span className="product-gloss" aria-hidden />
        </div>
        <div className="flex flex-1 flex-col px-2 pb-3 pt-4">
          <h2 className="line-clamp-2 font-display text-sm font-bold leading-tight sm:text-base">
            {product.name}
          </h2>
          <p className="mt-2 truncate text-xs text-muted-foreground">{product.specs}</p>
          <p className="mt-auto pt-4 text-lg font-bold text-primary">{formatPrice(product.price)}</p>
          {quantity === 0 ? (
            <Button
              key={flash}
              className={`mt-4 w-full rounded-none bg-primary text-primary-foreground hover:bg-primary/90 ${
                flash > 0 ? "add-flash" : ""
              }`}
              onClick={add}
            >
              Add to cart
            </Button>
          ) : (
            <div
              key={flash}
              className={`mt-4 flex items-center justify-between bg-accent text-accent-foreground transition-colors duration-300 ${
                flash > 0 ? "add-flash" : ""
              }`}
            >
              <Button
                size="icon"
                variant="ghost"
                className="rounded-none text-accent-foreground hover:bg-black/20 hover:text-accent-foreground"
                aria-label={`Remove one ${product.name} from cart`}
                onClick={onRemove}
              >
                <Minus className="h-4 w-4" aria-hidden />
              </Button>
              <span key={quantity} className="count-pop text-sm font-semibold" aria-live="polite">
                In cart: {quantity}
              </span>
              <Button
                size="icon"
                variant="ghost"
                className="rounded-none text-accent-foreground hover:bg-black/20 hover:text-accent-foreground"
                aria-label={`Add one more ${product.name} to cart`}
                onClick={add}
              >
                <Plus className="h-4 w-4" aria-hidden />
              </Button>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}

function ShopPage() {
  const { lines, add, setQuantity, itemCount, subtotal } = useCart();
  const quantities = new Map(lines.map((line) => [line.product.id, line.quantity]));

  const addToCart = (product: ShopProduct) => {
    add(product);
    playAddToCartSound();
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-6xl px-5 py-16">
        <Reveal dir="up">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold sm:text-5xl">Shop</h1>
              <p className="mt-3 text-sm text-muted-foreground">Earbuds, headphones, chargers and accessories.</p>
            </div>
            <ShopCartSheet
              lines={lines}
              itemCount={itemCount}
              subtotal={subtotal}
              onSetQuantity={setQuantity}
            />
          </div>
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {SHOP_PRODUCTS.map((product, i) => {
            const quantity = quantities.get(product.id) ?? 0;
            return (
              <li key={product.id} className="flex">
                <Reveal dir="y" delay={i * 60} className="flex w-full">
                  <ProductCard
                    product={product}
                    quantity={quantity}
                    onAdd={() => addToCart(product)}
                    onRemove={() => {
                      setQuantity(product.id, quantity - 1);
                      playRemoveFromCartSound();
                    }}
                  />
                </Reveal>
              </li>
            );
          })}
        </ul>
      </main>
      <Footer />
    </div>
  );
}
