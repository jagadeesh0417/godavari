"use client";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";

export default function CheckoutPage() {
  const { items, hydrated } = useCart();
  const grouped = items.reduce((all, product) => {
    const current = all.find(item => item.product.slug === product.slug);
    if (current) current.quantity += 1;
    else all.push({ product, quantity: 1 });
    return all;
  }, [] as { product: typeof items[number]; quantity: number }[]);
  const subtotal = items.reduce((sum, product) => sum + product.price, 0);
  const deliveryPending = subtotal < 999;

  if (!hydrated) return <section className="section checkout"><p className="eyebrow">Almost there</p><h1>Checkout</h1><div className="checkout-loading">Restoring your basket…</div></section>;

  return <section className="section checkout"><p className="eyebrow">Almost there</p><h1>Checkout</h1><div className="checkout-layout"><form className="checkout-box"><p>Payment and delivery details will be securely collected here.</p><label>Full name<input required placeholder="Your name" /></label><label>Phone number<input required type="tel" placeholder="+91" /></label><label>Delivery address<textarea required rows={4} placeholder="House, street, city and pincode" /></label><button className="btn btn-green" type="button" disabled={!grouped.length}>Continue to payment</button></form><aside className="order-summary"><h2>Order summary</h2>{grouped.length === 0 ? <div className="summary-empty"><p>Your basket is empty.</p><Link className="btn btn-green" href="/shop">Shop products</Link></div> : <><div className="summary-items">{grouped.map(({ product, quantity }) => <div className="summary-item" key={product.slug}><img src={product.images.studio} alt="" /><div><strong>{product.name.en}</strong><span>250g · ₹{product.price} each · Qty {quantity}</span></div><b>₹{product.price * quantity}</b></div>)}</div><div className="summary-line"><span>Subtotal</span><b>₹{subtotal}</b></div><div className="summary-line"><span>Delivery</span><span>{deliveryPending ? "Calculated after address" : "Free"}</span></div><div className="summary-total"><span>Payable total</span><b>₹{subtotal}{deliveryPending ? " +" : ""}</b></div><p className="demo-note">Demo payment mode · no charge will be made.</p></>}</aside></div></section>;
}
