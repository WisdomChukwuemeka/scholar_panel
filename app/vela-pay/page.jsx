"use client";
import { useEffect, useRef, useState } from "react";
import Script from "next/script";

const PAYSTACK_PUBLIC_KEY = "pk_live_8e77149e141f988a54899c5ae6c982b25d148e5d";

export default function VelaPayPage() {
  const [msg, setMsg] = useState("Opening secure payment. Please wait.");
  const opened = useRef(false);

  function openCheckout() {
    const q = new URLSearchParams(window.location.search);
    const tier = q.get("tier") || "premium";
    const ref = q.get("ref") || "";
    const email = q.get("email") || "";
    const amount = parseInt(q.get("amount") || "0", 10);
    if (!ref || !email || !amount) {
      setMsg("This payment link is not complete. Return to the Vela app and start again.");
      return;
    }
    if (!window.PaystackPop) {
      setMsg("Payment is still loading. Tap Pay with Paystack in a moment.");
      return;
    }
    const handler = window.PaystackPop.setup({
      key: PAYSTACK_PUBLIC_KEY,
      email: email,
      amount: amount,
      currency: "NGN",
      ref: ref,
      metadata: { tier: tier },
      callback: function () {
        setMsg("Payment sent. Return to the Vela app and tap I have sent the money.");
      },
      onClose: function () {
        setMsg("Payment window closed. Return to the Vela app to check or try again.");
      },
    });
    handler.openIframe();
  }

  useEffect(() => {
    if (opened.current) return;
    opened.current = true;
    const t = setTimeout(openCheckout, 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <main style={{ maxWidth: 420, margin: "0 auto", padding: "32px 20px", fontFamily: "system-ui, sans-serif", color: "#17211c" }}>
      <Script src="https://js.paystack.co/v1/inline.js" strategy="afterInteractive" />
      <h1 style={{ color: "#063f2e", fontSize: 28, margin: "0 0 8px" }}>Vela</h1>
      <p style={{ color: "#66736b", lineHeight: 1.5 }}>{msg}</p>
      <button type="button" onClick={openCheckout} style={{ background: "#063f2e", color: "#fff", border: 0, borderRadius: 12, padding: "16px 20px", fontSize: 17, fontWeight: 700, width: "100%", cursor: "pointer" }}>
        Pay with Paystack
      </button>
      <p style={{ color: "#66736b", lineHeight: 1.5 }}>
        After payment, return to the Vela app and tap I have sent the money.
        Vela checks the payment on the server before your plan opens.
      </p>
    </main>
  );
}
