"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { AlertCircle, Check, Clock, Loader2 } from "lucide-react";
import Link from "@/components/ui/LocLink";
import HeaderNav from "@/components/layout/HeaderNav";
import CartDrawer from "@/components/layout/CartDrawer";
import { useLocalized } from "@/lib/i18n";
import { useShopStore } from "@/store/useShopStore";

type VerifyState = "checking" | "paid" | "pending" | "unpaid";

export default function CheckoutReturnPage() {
  const l = useLocalized();
  const clearCart = useShopStore((s) => s.clearCart);
  const [state, setState] = useState<VerifyState>("checking");
  const [orderId, setOrderId] = useState("");
  const [invoiceUrl, setInvoiceUrl] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const order = params.get("order") ?? "";
    const invoiceId = params.get("invoice_id") ?? params.get("invoiceId") ?? "";
    const result = params.get("result") ?? "";

    if (!order && !invoiceId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setState(result === "success" ? "paid" : result === "pending" ? "pending" : "unpaid");
      return;
    }

    let active = true;
    fetch("/api/fawaterak/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId: order, invoiceId, result }),
    })
      .then((r) => r.json())
      .then((out: { state?: VerifyState; orderId?: string; invoiceUrl?: string | null }) => {
        if (!active) return;
        const resolved = out.state ?? (result === "pending" ? "pending" : "unpaid");
        if (out.orderId) setOrderId(out.orderId);
        else if (order) setOrderId(order);
        if (out.invoiceUrl) setInvoiceUrl(out.invoiceUrl);
        if (resolved === "paid" || resolved === "pending") {
          clearCart();
        }
        setState(resolved);
      })
      .catch(() => {
        if (!active) return;
        if (order) setOrderId(order);
        setState(result === "pending" ? "pending" : "unpaid");
      });

    return () => {
      active = false;
    };
  }, [clearCart]);

  return (
    <main id="main" className="page-in relative min-h-screen bg-sandy">
      <HeaderNav />
      <CartDrawer />

      <section className="mx-auto max-w-[680px] px-5 pb-24 pt-36 text-center md:pt-44">
        {state === "checking" && (
          <div className="flex flex-col items-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-green/10 text-green">
              <Loader2 className="h-8 w-8 animate-spin" />
            </span>
            <h1 className="mt-6 font-editorial text-3xl font-semibold text-green md:text-4xl">
              {l({ en: "Verifying your payment", ar: "جارٍ التحقق من عملية الدفع" })}
            </h1>
            <p className="mt-3 text-sm text-n500">
              {l({ en: "Please wait a moment while we confirm your transaction.", ar: "يرجى الانتظار لحظة لتأكيد المعاملة." })}
            </p>
          </div>
        )}

        {state === "paid" && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-green text-sandy">
              <Check className="h-8 w-8" />
            </span>
            <h1 className="mt-6 font-editorial text-4xl font-semibold text-green md:text-5xl">
              {l({ en: "Thank you, payment confirmed", ar: "تم تأكيد الدفع بنجاح، شكراً لك" })}
            </h1>
            <p className="mt-4 leading-relaxed text-n500">
              {orderId && (
                <>
                  {l({ en: "Order", ar: "رقم الطلب" })} <bdi className="font-semibold text-green">{orderId}</bdi>.{" "}
                </>
              )}
              {l({
                en: "We received your payment and are getting your coffee ready. We will contact you shortly to arrange delivery.",
                ar: "استلمنا الدفع وبنجهز طلبك الآن. سنتواصل معك قريباً لترتيب موعد التوصيل.",
              })}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/shop" className="btn btn-primary">
                {l({ en: "Keep shopping", ar: "متابعة التسوق" })}
              </Link>
              <Link href="/" className="btn btn-ghost">
                {l({ en: "Back home", ar: "الرئيسية" })}
              </Link>
            </div>
          </motion.div>
        )}

        {state === "pending" && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gold/25 text-green">
              <Clock className="h-8 w-8" />
            </span>
            <h1 className="mt-6 font-editorial text-4xl font-semibold text-green md:text-5xl">
              {l({ en: "Waiting for your payment", ar: "في انتظار إتمام الدفع" })}
            </h1>
            <p className="mt-4 leading-relaxed text-n500">
              {orderId && (
                <>
                  {l({ en: "Order", ar: "رقم الطلب" })} <bdi className="font-semibold text-green">{orderId}</bdi>.{" "}
                </>
              )}
              {l({
                en: "Complete the payment using your reference code. As soon as payment arrives, your order is confirmed automatically.",
                ar: "أكمل الدفع باستخدام الرقم المرجعي، وبمجرد إتمام الدفع سيتم تأكيد طلبك تلقائياً.",
              })}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {invoiceUrl && (
                <a href={invoiceUrl} className="btn btn-primary">
                  {l({ en: "View payment reference", ar: "عرض بيانات الدفع" })}
                </a>
              )}
              <Link href="/shop" className="btn btn-ghost">
                {l({ en: "Keep shopping", ar: "متابعة التسوق" })}
              </Link>
            </div>
          </motion.div>
        )}

        {state === "unpaid" && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#A8322F]/15 text-[#A8322F]">
              <AlertCircle className="h-8 w-8" />
            </span>
            <h1 className="mt-6 font-editorial text-4xl font-semibold text-green md:text-5xl">
              {l({ en: "Payment was not completed", ar: "لم تكتمل عملية الدفع" })}
            </h1>
            <p className="mt-4 leading-relaxed text-n500">
              {l({
                en: "No charge was made. You can try the payment again or return to checkout to choose another payment method.",
                ar: "لم يتم خصم أي مبلغ. يمكنك إعادة محاولة الدفع أو العودة لاختيار طريقة دفع أخرى.",
              })}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {invoiceUrl && (
                <a href={invoiceUrl} className="btn btn-primary">
                  {l({ en: "Try payment again", ar: "إعادة محاولة الدفع" })}
                </a>
              )}
              <Link href="/checkout" className="btn btn-ghost">
                {l({ en: "Back to checkout", ar: "العودة لإتمام الطلب" })}
              </Link>
            </div>
          </motion.div>
        )}
      </section>
    </main>
  );
}
