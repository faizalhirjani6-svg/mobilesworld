CREATE TABLE public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text NOT NULL UNIQUE,
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  delivery_address text NOT NULL,
  items jsonb NOT NULL,
  subtotal integer NOT NULL CHECK (subtotal >= 0),
  delivery_fee integer NOT NULL DEFAULT 0 CHECK (delivery_fee >= 0),
  total integer NOT NULL CHECK (total = subtotal + delivery_fee),
  payment_method text NOT NULL DEFAULT 'cod' CHECK (payment_method = 'cod'),
  payment_status text NOT NULL DEFAULT 'due' CHECK (payment_status = 'due'),
  order_status text NOT NULL DEFAULT 'placed' CHECK (order_status = 'placed'),
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT ALL ON public.orders TO service_role;

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Server manages COD orders"
ON public.orders
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);