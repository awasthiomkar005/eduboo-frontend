"use client";

import { useMemo, useState } from "react";
import { api } from "@/lib/apiClient";
import { useMeQuery } from "@/store/api/authApi";
import { useRouter } from "next/navigation";

// Minimal Razorpay types (no any)
type RazorpayHandlerResponse = {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
};

type RazorpayCheckoutOptions = {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description?: string;
  order_id: string;
  handler: (response: RazorpayHandlerResponse) => void;
  prefill?: { name?: string; email?: string; contact?: string };
  notes?: Record<string, string>;
  theme?: { color?: string };
};

interface RazorpayInstance {
  open: () => void;
  on?: (event: string, cb: (res: unknown) => void) => void;
}

interface Me {
  user_id?: string;
  id?: string;
  first_name?: string;
  firstName?: string;
  last_name?: string;
  lastName?: string;
  email?: string;
}

declare global {
  interface Window {
    Razorpay: new (options: RazorpayCheckoutOptions) => RazorpayInstance;
  }
}

type PlanKey = "quarter" | "half" | "threeQuarter" | "full";

type BuyCourse = {
  id: string;
  title: string;
  highlights: string[];
  price: { 
    basePrice: number;
    discountedPrice: number;
    currency: "INR";
    discountPercentage: number;
  };
};

function loadRazorpayScript() {
  return new Promise<void>((resolve, reject) => {
    if (document.getElementById("razorpay-script")) return resolve();
    const script = document.createElement("script");
    script.id = "razorpay-script";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Razorpay"));
    document.body.appendChild(script);
  });
}

const planToServer = (p: PlanKey) =>
  p === "threeQuarter" ? "threequarter" : p;

const currencyToCountry = (currency?: string) => {
  switch ((currency || "").toUpperCase()) {
    case "INR":
      return "India";
    case "USD":
      return "United States";
    case "AED":
      return "United Arab Emirates";
    case "GBP":
      return "United Kingdom";
    default:
      return "India";
  }
};

function BuyCourseModal({
  open,
  onClose,
  course,
}: {
  open: boolean;
  onClose: () => void;
  course: BuyCourse;
}) {
  const [plan, setPlan] = useState<PlanKey>("half");
  const [submitting, setSubmitting] = useState(false);

  const me = useMeQuery().data as Me | null; // get user
  const userId =
    // adjust to your user type shape
    // Prefer user_id; fallback to id
    me?.user_id ?? me?.id ?? null;

  const multipliers: Record<PlanKey, number> = {
    quarter: 0.25,
    half: 0.5,
    threeQuarter: 0.75,
    full: 1,
  };

  const calc = useMemo(() => {
    const { basePrice, discountPercentage } = course.price;
    
    // Calculate proportional base price based on plan
    const proportionalBase = Math.round(basePrice * multipliers[plan]);
    
    // Apply discount percentage to the proportional base
    const discount = Math.round(proportionalBase * (discountPercentage / 100));
    const total = Math.max(0, proportionalBase - discount);
    
    return { base: proportionalBase, discount, total };
  }, [course.price, plan]);

  const startPayment = async () => {
    try {
      if (!userId) {
        alert("Please log in to continue");
        return;
      }

      setSubmitting(true);
      await loadRazorpayScript();

      const body = {
        course_id: course.id,
        user_id: userId,
        planType: planToServer(plan),
        countryName: currencyToCountry(course.price.currency),
      };

      const orderRes = await api.post("/api/payment/capturepayment", body);
      const order = orderRes.data?.data || orderRes.data;

      const orderId: string = order.orderId ?? order.id;
      if (!orderId) {
        console.error("Order id missing in response", order);
        alert("Could not create order. Please try again.");
        return;
      }

      const meta = {
        course_id: String(course.id),
        user_id: String(userId),
        planType: planToServer(plan),
        moduleCount: Number(order.moduleCount ?? 0),
        amount: Number(order.amount ?? 0) / 100,
      };

      const planLabel =
        plan === "threeQuarter"
          ? "3 Quarter"
          : plan === "half"
            ? "Half"
            : plan === "quarter"
              ? "Quarter"
              : "Full";

      const options: RazorpayCheckoutOptions = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "",
        amount: Number(order.amount),
        currency: order.currency || course.price.currency,
        name: "YuvaX",
        description: `${course.title} - ${planLabel} plan`,
        order_id: orderId,
        theme: { color: "#10A337" },
        handler: async (response) => {
          try {
            console.log("razorpay payment ID :", response.razorpay_order_id);
            console.log("razorpay payment ID :", response.razorpay_payment_id);
            console.log("razorpay payment ID :", response.razorpay_signature);

            const verifyRes = await api.post("/api/payment/verify-payment", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              ...meta,
            });
            const verify = verifyRes.data?.data || verifyRes.data;
            if (verify?.success ?? verify?.valid) {
              alert("Payment successful! 🎉");
              onClose();
            } else {
              alert("Payment verification failed.");
            }
          } catch (err) {
            console.error(err);
            alert("Payment verification failed.");
          }
        },
        prefill: {
          name:
            (me?.first_name || me?.firstName || "") +
            " " +
            (me?.last_name || me?.lastName || ""),
          email: (me)?.email || "student@example.com",
        },
        notes: {
          courseId: course.id,
          userId: String(userId),
          planType: planToServer(plan),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

      rzp.on?.("payment.failed", (e) => {
        console.error("Razorpay payment failed", e);
        alert("Oops! Payment failed. Please try again.");
      });

    } catch (err) {
      console.error(err);
      alert("Unable to start payment right now.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-3 md:p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        onTouchStart={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl mx-auto rounded-2xl bg-white shadow-xl overflow-hidden max-h-[95vh] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">

        {/* Header */}
        <div className="p-4 sm:p-5 md:p-6 bg-gradient-to-r from-[#13d0be] to-[#bbdb49] text-white">
          <div className="flex justify-between items-start gap-3">
            <div className="space-y-2 flex-1 min-w-0">
              <h1 className="font-extrabold text-base sm:text-lg md:text-xl leading-tight">
                Code. Create. Conquer.
              </h1>
              <p className="text-xs sm:text-sm opacity-95 leading-relaxed">
                Build a strong programming foundation with YuvaX and accelerate your path to success.
              </p>

            </div>
            <button
              onClick={onClose}
              className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/20 hover:bg-white/30 grid place-items-center transition-transform active:scale-95"
              aria-label="Close"
            >
              <span className="text-xs sm:text-sm">✕</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 md:p-6 grid grid-cols-1 lg:grid-cols-1 gap-4 md:gap-6">

          {/* Left Column - Price Selection */}
          <div className="space-y-4">
            <div className="w-full flex flex-col items-center gap-3 sm:gap-4">
              {/* Title */}
              <div className="w-full flex justify-start">
                <h2 className="text-base sm:text-lg font-bold text-zinc-800 leading-7">
                  Set Your Learning Price
                </h2>
              </div>

              {/* Price Options - Responsive Grid */}
              <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                {([
                  ["quarter", "Quarter"],
                  ["half", "Half"],
                  ["threeQuarter", "3 Quarter"],
                  ["full", "Full"],
                ] as [PlanKey, string][]).map(([k, label]) => {
                  const active = plan === k;
                  return (
                    <button
                      key={k}
                      onClick={() => setPlan(k)}
                      className={`flex items-center justify-center gap-1 sm:gap-2 p-2 sm:p-3 rounded-lg sm:rounded-xl border transition-all duration-200 
                        ${active
                          ? "bg-emerald-50 border-emerald-500 shadow-sm"
                          : "border-gray-300 hover:bg-gray-50 hover:border-emerald-400"
                        } focus:ring-2 focus:ring-emerald-400/50 focus:outline-none`}
                    >
                      {/* Radio Indicator */}
                      <div
                        className={`w-3 h-3 sm:w-4 sm:h-4 flex items-center justify-center rounded-full border-2 
                          ${active ? "border-emerald-500" : "border-emerald-300"}`}
                      >
                        {active && (
                          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full"></div>
                        )}
                      </div>

                      {/* Label */}
                      <span
                        className={`font-bold transition-colors duration-200 whitespace-nowrap
                          ${active ? "text-emerald-600 text-xs sm:text-sm" : "text-stone-600 text-xs"}`}
                      >
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="space-y-4">
            <div className="rounded-xl border p-4 bg-[#E9F7F1]">
              <p className="font-semibold mb-3 text-gray-900 text-sm">Order Summary</p>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-600">Original Price:</span>
                  <span className="font-medium text-red-500">₹ {calc.base.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-green-700">
                  <span>Discounts ({course.price.discountPercentage}% Off):</span>
                  <span className="font-medium">-₹ {calc.discount.toLocaleString()}</span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between items-center font-semibold">
                    <span className="text-sm text-green-800">Total</span>
                    <span className="text-base sm:text-lg text-[#10A337]">₹ {calc.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Button */}
            <button
              disabled={submitting}
              onClick={startPayment}
              className="w-full h-11 sm:h-12 rounded-full bg-[#10A337] text-white font-semibold hover:opacity-90 disabled:opacity-60 transition-all duration-200 active:scale-[0.98] text-sm"
            >
              {submitting ? "Starting payment..." : "Pay Now"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BuyCourseModal;