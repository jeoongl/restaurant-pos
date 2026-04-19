"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Cashier() {
  const [products, setProducts] = useState<any[]>([]);
  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const { data } = await supabase.from("products").select("*");
    setProducts(data || []);
  };

  const addToCart = (product: any) => {
    const existing = cart.find((i) => i.id === product.id);

    if (existing) {
      setCart(
        cart.map((i) =>
          i.id === product.id
            ? { ...i, qty: i.qty + 1 }
            : i
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeItem = (id: string) => {
    setCart(cart.filter((i) => i.id !== id));
  };

  const total = cart.reduce(
    (sum, i) => sum + i.price * i.qty,
    0
  );

  return (
    <div style={styles.container}>
      {/* LEFT: PRODUCTS */}
      <div style={styles.left}>
        <h2>Products</h2>

        <div style={styles.grid}>
          {products.map((p) => (
            <button
              key={p.id}
              onClick={() => addToCart(p)}
              style={styles.productCard}
            >
              <div style={{ fontWeight: "bold" }}>{p.name}</div>
              <div>₱{p.price}</div>
            </button>
          ))}
        </div>
      </div>

      {/* RIGHT: CART */}
      <div style={styles.right}>
        <h2>Cart</h2>

        <div style={{ flex: 1 }}>
          {cart.length === 0 && <p>No items</p>}

          {cart.map((item) => (
            <div key={item.id} style={styles.cartItem}>
              <div>
                {item.name} × {item.qty}
              </div>
              <div>
                ₱{item.price * item.qty}
              </div>

              <button onClick={() => removeItem(item.id)}>
                X
              </button>
            </div>
          ))}
        </div>

        {/* TOTAL */}
        <div style={styles.footer}>
          <h3>Total: ₱{total}</h3>
          <button style={styles.checkout}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

const styles: any = {
  container: {
    display: "flex",
    height: "100vh",
    fontFamily: "Arial",
  },
  left: {
    flex: 2,
    padding: 20,
    background: "#f5f5f5",
  },
  right: {
    flex: 1,
    padding: 20,
    background: "#fff",
    borderLeft: "1px solid #ddd",
    display: "flex",
    flexDirection: "column",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 10,
  },
  productCard: {
    padding: 15,
    background: "white",
    border: "1px solid #ddd",
    cursor: "pointer",
  },
  cartItem: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  footer: {
    marginTop: "auto",
    borderTop: "1px solid #ddd",
    paddingTop: 10,
  },
  checkout: {
    width: "100%",
    padding: 10,
    background: "black",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};