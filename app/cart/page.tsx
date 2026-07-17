"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import FooterSection from "@/components/FooterSection";
import { useCartStore } from "@/lib/cartStore";
import { Minus, Plus, Trash2, ShoppingBag, ChevronRight, CheckCircle2, MapPin, Phone, User, Mail, CreditCard } from "lucide-react";

type Step = "cart" | "checkout" | "confirmed";

const CITIES = [
  "Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad",
  "Multan", "Peshawar", "Quetta", "Sialkot", "Gujranwala",
  "Hyderabad", "Bahawalpur", "Abbottabad", "Sargodha", "Other",
];

function StepIndicator({ step }: { step: Step }) {
  const steps = [
    { key: "cart", label: "Cart" },
    { key: "checkout", label: "Details" },
    { key: "confirmed", label: "Confirmed" },
  ];
  const idx = steps.findIndex((s) => s.key === step);
  return (
    <div className="flex items-center justify-center gap-0 mb-8">
      {steps.map((s, i) => (
        <div key={s.key} className="flex items-center">
          <div className="flex flex-col items-center gap-1">
            <div className={`flex h-8 w-8 items-center justify-center rounded-full text-[12px] font-black transition-colors
              ${i < idx ? "bg-[#E0B252] text-black" : i === idx ? "bg-[#111] text-white" : "bg-[#E8E8E8] text-[#AAA]"}`}>
              {i < idx ? <CheckCircle2 size={16} /> : i + 1}
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-wide ${i === idx ? "text-[#111]" : "text-[#AAA]"}`}>
              {s.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={`mx-3 mb-4 h-px w-14 sm:w-20 transition-colors ${i < idx ? "bg-[#E0B252]" : "bg-[#E8E8E8]"}`} />
          )}
        </div>
      ))}
    </div>
  );
}

export default function CartPage() {
  const { items, removeItem, updateQty, clearCart } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<Step>("cart");
  const [form, setForm] = useState({
    name: "", phone: "", email: "", address: "", city: "", payment: "cod", notes: "",
  });
  const [errors, setErrors] = useState<Partial<typeof form>>({});
  const [orderNumber, setOrderNumber] = useState("");

  useEffect(() => setMounted(true), []);

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const shipping = 0;
  const total = subtotal + shipping;

  function validate() {
    const e: Partial<typeof form> = {};
    if (!form.name.trim()) e.name = "Name required";
    if (!/^03\d{9}$/.test(form.phone.replace(/\s/g, ""))) e.phone = "Valid Pakistani number (03XXXXXXXXX)";
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.address.trim()) e.address = "Address required";
    if (!form.city) e.city = "City required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handlePlaceOrder() {
    if (!validate()) return;
    const num = "LB-" + Date.now().toString().slice(-6);
    setOrderNumber(num);
    clearCart();
    setStep("confirmed");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (!mounted) {
    return (
      <div className="site-wrapper">
        <TopBar /><Header />
        <div className="flex min-h-[60vh] items-center justify-center bg-[#FAFAFA]">
          <p className="text-[14px] text-[#888]">Loading cart…</p>
        </div>
        <FooterSection />
      </div>
    );
  }

  return (
    <div className="site-wrapper">
      <TopBar />
      <Header />

      <main className="min-h-[70vh] bg-[#FAFAFA]">
        {/* Page header */}
        <div className="bg-white border-b border-[#F0F0F0] px-5 py-8">
          <div className="mx-auto max-w-[1350px]">
            <h1 className="mb-6 text-center text-2xl font-black uppercase tracking-wide text-[#111]">
              {step === "cart" ? "Your Cart" : step === "checkout" ? "Order Details" : "Order Confirmed"}
            </h1>
            <StepIndicator step={step} />
          </div>
        </div>

        <div className="mx-auto max-w-[1350px] px-5 py-8 sm:px-8">

          {/* ── STEP 1: CART ── */}
          {step === "cart" && (
            <>
              {items.length === 0 ? (
                <div className="flex flex-col items-center gap-6 py-24 text-center">
                  <ShoppingBag size={60} className="text-[#DDD]" />
                  <p className="text-[16px] font-bold text-[#555]">Your cart is empty</p>
                  <p className="text-[13px] text-[#999]">Add some products to get started</p>
                  <Link href="/shop" className="mt-2 inline-block rounded-xl bg-[#E0B252] px-10 py-3.5 text-[11px] font-black uppercase tracking-wider text-black hover:bg-[#D4A33E] transition-colors">
                    Browse Products
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
                  {/* Items */}
                  <div className="flex-1 space-y-3">
                    <p className="text-[11px] font-black uppercase tracking-[2px] text-[#AAA] mb-4">{count} item{count !== 1 ? "s" : ""}</p>

                    {items.map((item) => (
                      <div key={item.id} className="flex gap-4 rounded-2xl border border-[#EDEDED] bg-white p-4 shadow-sm">
                        <Link href={`/shop/${item.id}`} className="relative h-[100px] w-[80px] flex-shrink-0 overflow-hidden rounded-xl bg-[#F4F4F4]">
                          <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
                        </Link>

                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-[13px] font-bold text-[#111] leading-snug">{item.name}</p>
                              <p className="mt-0.5 text-[12px] text-[#888]">PKR {item.price.toLocaleString()} / unit</p>
                            </div>
                            <button onClick={() => removeItem(item.id)} aria-label="Remove" className="rounded-full p-1 text-[#CCC] hover:bg-red-50 hover:text-red-500 transition-colors">
                              <Trash2 size={14} />
                            </button>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-0.5 rounded-full border border-[#E8E8E8] bg-[#FAFAFA]">
                              <button onClick={() => updateQty(item.id, item.qty - 1)} aria-label="Decrease" className="flex h-8 w-8 items-center justify-center rounded-full text-[#555] hover:bg-[#F0F0F0] transition-colors">
                                <Minus size={12} />
                              </button>
                              <span className="w-8 text-center text-[13px] font-black text-[#111]">{item.qty}</span>
                              <button onClick={() => updateQty(item.id, item.qty + 1)} aria-label="Increase" className="flex h-8 w-8 items-center justify-center rounded-full text-[#555] hover:bg-[#F0F0F0] transition-colors">
                                <Plus size={12} />
                              </button>
                            </div>
                            <p className="text-[14px] font-black text-[#111]">PKR {(item.price * item.qty).toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                    ))}

                    <button onClick={clearCart} className="mt-2 text-[11px] text-[#CCC] underline hover:text-red-400 transition-colors">
                      Remove all items
                    </button>
                  </div>

                  {/* Summary */}
                  <div className="lg:w-[300px]">
                    <div className="sticky top-6 rounded-2xl border border-[#EDEDED] bg-white p-6 shadow-sm">
                      <p className="mb-5 text-[11px] font-black uppercase tracking-[2px] text-[#111]">Order Summary</p>

                      <div className="space-y-3 text-[13px]">
                        <div className="flex justify-between text-[#666]">
                          <span>Subtotal ({count} items)</span>
                          <span className="font-semibold text-[#111]">PKR {subtotal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-[#666]">
                          <span>Shipping</span>
                          <span className="font-semibold text-green-600">Free</span>
                        </div>
                        <div className="flex justify-between border-t border-[#F0F0F0] pt-3 text-[15px] font-black text-[#111]">
                          <span>Total</span>
                          <span>PKR {total.toLocaleString()}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => { setStep("checkout"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#E0B252] py-4 text-[11px] font-black uppercase tracking-wider text-black hover:bg-[#D4A33E] transition-colors"
                      >
                        Proceed to Checkout <ChevronRight size={15} />
                      </button>

                      <Link href="/shop" className="mt-3 block text-center text-[12px] text-[#AAA] hover:text-[#111] transition-colors">
                        ← Continue Shopping
                      </Link>

                      {/* Trust badges */}
                      <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#F0F0F0] pt-5">
                        {[["🔒", "Secure"], ["🚚", "Free Ship"], ["✅", "COD"]].map(([icon, label]) => (
                          <div key={label} className="flex flex-col items-center gap-1 text-center">
                            <span className="text-lg">{icon}</span>
                            <span className="text-[9px] font-bold uppercase tracking-wide text-[#AAA]">{label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* ── STEP 2: CHECKOUT FORM ── */}
          {step === "checkout" && (
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
              {/* Form */}
              <div className="flex-1 space-y-5">
                {/* Personal info */}
                <div className="rounded-2xl border border-[#EDEDED] bg-white p-6 shadow-sm">
                  <div className="mb-4 flex items-center gap-2">
                    <User size={16} className="text-[#E0B252]" />
                    <p className="text-[11px] font-black uppercase tracking-[2px] text-[#111]">Personal Information</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-[#555]">Full Name *</label>
                      <input
                        type="text" placeholder="Muhammad Ali"
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        className={`w-full rounded-xl border px-4 py-3 text-[13px] outline-none transition focus:border-[#E0B252] focus:ring-2 focus:ring-[#E0B252]/20 ${errors.name ? "border-red-400" : "border-[#E0E0E0]"}`}
                      />
                      {errors.name && <p className="mt-1 text-[11px] text-red-500">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-[#555]">Phone *</label>
                      <div className="relative">
                        <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#AAA]" />
                        <input
                          type="tel" placeholder="03XX-XXXXXXX"
                          value={form.phone}
                          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                          className={`w-full rounded-xl border py-3 pl-9 pr-4 text-[13px] outline-none transition focus:border-[#E0B252] focus:ring-2 focus:ring-[#E0B252]/20 ${errors.phone ? "border-red-400" : "border-[#E0E0E0]"}`}
                        />
                      </div>
                      {errors.phone && <p className="mt-1 text-[11px] text-red-500">{errors.phone}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-[#555]">Email (Optional)</label>
                      <div className="relative">
                        <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#AAA]" />
                        <input
                          type="email" placeholder="email@example.com"
                          value={form.email}
                          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                          className={`w-full rounded-xl border py-3 pl-9 pr-4 text-[13px] outline-none transition focus:border-[#E0B252] focus:ring-2 focus:ring-[#E0B252]/20 ${errors.email ? "border-red-400" : "border-[#E0E0E0]"}`}
                        />
                      </div>
                      {errors.email && <p className="mt-1 text-[11px] text-red-500">{errors.email}</p>}
                    </div>
                  </div>
                </div>

                {/* Delivery address */}
                <div className="rounded-2xl border border-[#EDEDED] bg-white p-6 shadow-sm">
                  <div className="mb-4 flex items-center gap-2">
                    <MapPin size={16} className="text-[#E0B252]" />
                    <p className="text-[11px] font-black uppercase tracking-[2px] text-[#111]">Delivery Address</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-[#555]">Street Address *</label>
                      <input
                        type="text" placeholder="House #, Street, Area"
                        value={form.address}
                        onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                        className={`w-full rounded-xl border px-4 py-3 text-[13px] outline-none transition focus:border-[#E0B252] focus:ring-2 focus:ring-[#E0B252]/20 ${errors.address ? "border-red-400" : "border-[#E0E0E0]"}`}
                      />
                      {errors.address && <p className="mt-1 text-[11px] text-red-500">{errors.address}</p>}
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-[#555]">City *</label>
                      <select
                        value={form.city}
                        onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                        className={`w-full rounded-xl border bg-white px-4 py-3 text-[13px] outline-none transition focus:border-[#E0B252] focus:ring-2 focus:ring-[#E0B252]/20 ${errors.city ? "border-red-400" : "border-[#E0E0E0]"}`}
                      >
                        <option value="">Select city</option>
                        {CITIES.map((c) => <option key={c}>{c}</option>)}
                      </select>
                      {errors.city && <p className="mt-1 text-[11px] text-red-500">{errors.city}</p>}
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wide text-[#555]">Order Notes (Optional)</label>
                      <input
                        type="text" placeholder="e.g. call before delivery"
                        value={form.notes}
                        onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                        className="w-full rounded-xl border border-[#E0E0E0] px-4 py-3 text-[13px] outline-none transition focus:border-[#E0B252] focus:ring-2 focus:ring-[#E0B252]/20"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment method */}
                <div className="rounded-2xl border border-[#EDEDED] bg-white p-6 shadow-sm">
                  <div className="mb-4 flex items-center gap-2">
                    <CreditCard size={16} className="text-[#E0B252]" />
                    <p className="text-[11px] font-black uppercase tracking-[2px] text-[#111]">Payment Method</p>
                  </div>
                  <div className="space-y-3">
                    {[
                      { value: "cod", label: "Cash on Delivery", desc: "Pay when your order arrives", icon: "💵" },
                      { value: "bank", label: "Bank Transfer", desc: "Transfer before dispatch", icon: "🏦" },
                    ].map((opt) => (
                      <label key={opt.value} className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 p-4 transition ${form.payment === opt.value ? "border-[#E0B252] bg-[#FBF7ED]" : "border-[#EDEDED] hover:border-[#E0B252]/40"}`}>
                        <input type="radio" name="payment" value={opt.value} checked={form.payment === opt.value} onChange={(e) => setForm((f) => ({ ...f, payment: e.target.value }))} className="accent-[#E0B252]" />
                        <span className="text-2xl">{opt.icon}</span>
                        <div>
                          <p className="text-[13px] font-bold text-[#111]">{opt.label}</p>
                          <p className="text-[11px] text-[#888]">{opt.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep("cart")} className="rounded-xl border border-[#E0E0E0] px-6 py-3.5 text-[11px] font-black uppercase tracking-wide text-[#555] hover:border-[#111] transition-colors">
                    ← Back
                  </button>
                  <button onClick={handlePlaceOrder} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#E0B252] py-3.5 text-[11px] font-black uppercase tracking-wider text-black hover:bg-[#D4A33E] transition-colors">
                    Place Order <ChevronRight size={15} />
                  </button>
                </div>
              </div>

              {/* Mini summary */}
              <div className="lg:w-[280px]">
                <div className="sticky top-6 rounded-2xl border border-[#EDEDED] bg-white p-5 shadow-sm">
                  <p className="mb-4 text-[11px] font-black uppercase tracking-[2px] text-[#111]">Order Summary</p>
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.id} className="flex items-center gap-3">
                        <div className="relative h-12 w-10 flex-shrink-0 overflow-hidden rounded-lg bg-[#F4F4F4]">
                          <Image src={item.image} alt={item.name} fill className="object-cover" sizes="40px" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[12px] font-semibold text-[#111]">{item.name}</p>
                          <p className="text-[11px] text-[#888]">x{item.qty}</p>
                        </div>
                        <p className="text-[12px] font-bold text-[#111]">PKR {(item.price * item.qty).toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 border-t border-[#F0F0F0] pt-4">
                    <div className="flex justify-between text-[13px]">
                      <span className="text-[#666]">Shipping</span>
                      <span className="font-semibold text-green-600">Free</span>
                    </div>
                    <div className="mt-2 flex justify-between text-[15px] font-black text-[#111]">
                      <span>Total</span>
                      <span>PKR {total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── STEP 3: CONFIRMED ── */}
          {step === "confirmed" && (
            <div className="mx-auto max-w-[560px] py-8 text-center">
              <div className="mb-6 flex justify-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-green-50">
                  <CheckCircle2 size={52} className="text-green-500" strokeWidth={1.5} />
                </div>
              </div>

              <h2 className="text-2xl font-black uppercase tracking-wide text-[#111]">Order Placed!</h2>
              <p className="mt-2 text-[13px] text-[#888]">Shukriya! Aapka order kamiyabi se receive ho gaya.</p>

              <div className="mt-6 rounded-2xl border border-[#EDEDED] bg-white p-6 shadow-sm text-left">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-[11px] font-black uppercase tracking-[2px] text-[#111]">Order Number</p>
                  <span className="rounded-lg bg-[#FBF7ED] px-3 py-1 text-[13px] font-black text-[#C49A3C]">{orderNumber}</span>
                </div>
                <div className="space-y-2 text-[13px]">
                  <div className="flex justify-between"><span className="text-[#888]">Name</span><span className="font-semibold text-[#111]">{form.name}</span></div>
                  <div className="flex justify-between"><span className="text-[#888]">Phone</span><span className="font-semibold text-[#111]">{form.phone}</span></div>
                  <div className="flex justify-between"><span className="text-[#888]">City</span><span className="font-semibold text-[#111]">{form.city}</span></div>
                  <div className="flex justify-between"><span className="text-[#888]">Payment</span><span className="font-semibold text-[#111]">{form.payment === "cod" ? "Cash on Delivery" : "Bank Transfer"}</span></div>
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-[#FBF7ED] p-4 text-[13px] text-[#888]">
                📦 Delivery: <span className="font-semibold text-[#111]">3–5 working days</span> &nbsp;·&nbsp;
                📞 Hamare agent aapko <span className="font-semibold text-[#111]">24 ghante</span> mein contact karein ge
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Link href="/" className="rounded-xl border border-[#E0E0E0] px-8 py-3.5 text-[11px] font-black uppercase tracking-wide text-[#555] hover:border-[#111] transition-colors">
                  Go to Home
                </Link>
                <Link href="/shop" className="rounded-xl bg-[#E0B252] px-8 py-3.5 text-[11px] font-black uppercase tracking-wider text-black hover:bg-[#D4A33E] transition-colors">
                  Continue Shopping
                </Link>
              </div>
            </div>
          )}

        </div>
      </main>

      <FooterSection />
    </div>
  );
}
