// ============================================================================
// Core4.AI – MerchantLayout (North Star Aligned / v2)
// Merchant OS shell for market intelligence, campaign control, and decisions
// ============================================================================

import React, { useEffect, useMemo, useState } from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";
import { DEMO_MODE, DEMO_WATERMARK } from "@/config/demoConfig";

import DecisionCard from "./DecisionCard";

import {
  Squares2X2Icon,
  CubeIcon,
  TagIcon,
  SparklesIcon,
  MegaphoneIcon,
  BanknotesIcon,
  ChartBarIcon,
  TicketIcon,
  ChartPieIcon,
  SignalIcon,
  InformationCircleIcon,
  XMarkIcon,
  Bars3Icon,
  FireIcon,
  ChevronLeftIcon,
  BellAlertIcon,
  BoltIcon,
  ArrowTrendingUpIcon,
} from "@heroicons/react/24/outline";

// ============================================================================
// CONFIG
// ============================================================================

const sidebarSections = [
  {
    title: "السوق",
    items: [
      { icon: Squares2X2Icon, label: "مركز القرار", to: "/merchant" },
      { icon: MegaphoneIcon, label: "الحملات", to: "/merchant/campaigns" },
      { icon: SignalIcon, label: "إشارات الطلب", to: "/merchant/demand-signals" },
      { icon: ChartPieIcon, label: "تحليل السوق (MIT)", to: "/merchant/market-insights" },
    ],
  },
  {
    title: "التنفيذ",
    items: [
      { icon: CubeIcon, label: "المنتجات", to: "/merchant/products" },
      { icon: TagIcon, label: "التسعير", to: "/merchant/pricing" },
      { icon: TicketIcon, label: "العروض والخصومات", to: "/merchant/offers" },
      { icon: SparklesIcon, label: "الاستديو الإبداعي", to: "/merchant/creative" },
    ],
  },
  {
    title: "النتائج",
    items: [
      { icon: BanknotesIcon, label: "الأرباح", to: "/merchant/earnings" },
      { icon: ChartBarIcon, label: "التحليلات", to: "/merchant/analytics" },
    ],
  },
];

// ============================================================================
// MAIN
// ============================================================================

export default function MerchantLayout() {
  const location = useLocation();

  const isRoot = location.pathname === "/merchant";
  const isDashboard = location.pathname === "/merchant/dashboard";

  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Temporary intelligent surface state
  const marketContext = useMemo(
    () => ({
      marketName: "الإلكترونيات",
      activeCampaigns: 3,
      marketStatus: "نشط",
      marketStatusTone: "success",
      nearestUnlockCampaign: "حملة اللابتوب",
      nearestUnlockProgress: 92,
      buyersToday: 48,
      growthRate: 18,
      pendingActions: 2,
    }),
    []
  );

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") {
        setIsDemoModalOpen(false);
        setIsSidebarOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-slate-100" dir="rtl">
      {DEMO_MODE && DEMO_WATERMARK && <DemoWatermark />}

      <div className="flex min-h-screen">
        {/* Mobile overlay */}
        {isSidebarOpen && (
          <button
            type="button"
            aria-label="إغلاق القائمة"
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* SIDEBAR */}
        <aside
          className={`
            fixed right-0 top-0 z-50 h-screen w-80 max-w-[85vw]
            transform border-l border-slate-200 bg-white/95 backdrop-blur-xl
            shadow-2xl transition-transform duration-300
            lg:sticky lg:z-20 lg:w-72 lg:max-w-none lg:translate-x-0 lg:shadow-none
            ${isSidebarOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"}
          `}
        >
          <div className="flex h-full flex-col">
            {/* Sidebar header */}
            <div className="border-b border-slate-200 px-5 py-5">
              <div className="flex items-start justify-between gap-3">
                <button
                  type="button"
                  className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
                  onClick={() => setIsSidebarOpen(false)}
                >
                  <XMarkIcon className="h-5 w-5" />
                </button>

                <div className="flex-1 text-right">
                  <NavLink
                    to="/merchant"
                    end
                    className="inline-flex items-center gap-2 text-2xl font-black tracking-tight text-emerald-600"
                  >
                    <span>مركز القرار</span>
                  </NavLink>

                  <p className="mt-1 text-xs text-slate-500">
                    نظام تشغيل السوق للتاجر
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-emerald-100 bg-gradient-to-l from-emerald-50 to-white p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="text-right">
                    <div className="text-xs text-slate-500">تنبيه مباشر</div>
                    <div className="mt-1 text-sm font-bold text-slate-900">
                      {marketContext.nearestUnlockCampaign} قريبة من فك القفل
                    </div>
                    <div className="mt-2 flex items-center justify-end gap-2 text-xs">
                      <span className="rounded-full bg-red-50 px-2 py-1 font-semibold text-red-600">
                        {marketContext.nearestUnlockProgress}%
                      </span>
                      <span className="text-slate-500">جاهزية الإطلاق</span>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-red-50 p-2">
                    <FireIcon className="h-5 w-5 text-red-500" />
                  </div>
                </div>

                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-red-400 transition-all duration-700"
                    style={{ width: `${marketContext.nearestUnlockProgress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto px-4 py-4">
              {sidebarSections.map((section) => (
                <div key={section.title} className="mb-6">
                  <div className="mb-2 px-2 text-xs font-bold tracking-wide text-slate-400">
                    {section.title}
                  </div>

                  <div className="space-y-1.5">
                    {section.items.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.to === "/merchant"}
                        className={({ isActive }) =>
                          [
                            "group flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-200",
                            isActive
                              ? "bg-gradient-to-l from-emerald-600 to-emerald-500 text-white shadow-lg shadow-emerald-200"
                              : "text-slate-700 hover:bg-slate-100 hover:text-slate-900",
                          ].join(" ")
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <ChevronLeftIcon
                              className={`h-4 w-4 transition-transform ${
                                isActive ? "text-white" : "text-slate-400 group-hover:-translate-x-0.5"
                              }`}
                            />

                            <div className="flex items-center gap-3 flex-row-reverse">
                              <item.icon
                                className={`h-5 w-5 ${
                                  isActive ? "text-white" : "text-slate-500"
                                }`}
                              />
                              <span className="text-sm font-semibold">
                                {item.label}
                              </span>
                            </div>
                          </>
                        )}
                      </NavLink>
                    ))}
                  </div>
                </div>
              ))}
            </nav>

            {/* Sidebar footer */}
            <div className="border-t border-slate-200 p-4">
              <div className="rounded-2xl bg-slate-50 p-4">
                <div className="flex items-start justify-between gap-3">
                  <InformationCircleIcon className="h-5 w-5 text-emerald-500" />
                  <div className="text-right">
                    <div className="text-sm font-bold text-slate-900">
                      Merchant Intelligence
                    </div>
                    <div className="mt-1 text-xs leading-6 text-slate-500">
                      Core4.AI لا يعرض بيانات فقط، بل يحول الطلب إلى قرارات قابلة للتنفيذ.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* CONTENT */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* TOP BAR */}
          <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/85 backdrop-blur-xl">
            <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="rounded-2xl border border-slate-200 bg-white p-2.5 text-slate-600 shadow-sm hover:bg-slate-50 lg:hidden"
                  onClick={() => setIsSidebarOpen(true)}
                >
                  <Bars3Icon className="h-5 w-5" />
                </button>

                <div className="text-right">
                  <div className="text-xs font-semibold text-slate-400">
                    Merchant OS
                  </div>
                  <h1 className="text-lg font-black tracking-tight text-slate-900">
                    {isRoot || isDashboard ? "سطح القرار" : pageTitleFromPath(location.pathname)}
                  </h1>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <QuickPill
                  icon={SignalIcon}
                  label={`+${marketContext.growthRate}% نمو`}
                  tone="success"
                />
                <QuickPill
                  icon={ArrowTrendingUpIcon}
                  label={`${marketContext.buyersToday} مشترٍ اليوم`}
                  tone="neutral"
                />
                <QuickPill
                  icon={BellAlertIcon}
                  label={`${marketContext.pendingActions} إجراءات معلقة`}
                  tone="warning"
                />
              </div>
            </div>
          </header>

          {/* PAGE BODY */}
          <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
            {/* Context strip */}
            <section className="mb-6 grid grid-cols-1 gap-4 xl:grid-cols-[1.3fr_1fr]">
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="text-right">
                    <div className="text-xs font-bold text-slate-400">
                      سياق السوق الحالي
                    </div>
                    <div className="mt-1 text-xl font-black tracking-tight text-slate-900">
                      السوق: {marketContext.marketName}
                    </div>
                    <div className="mt-2 flex flex-wrap items-center justify-end gap-2 text-sm text-slate-500">
                      <span>{marketContext.activeCampaigns} حملات نشطة</span>
                      <span className="text-slate-300">•</span>
                      <span>{marketContext.buyersToday} مشترٍ جديد اليوم</span>
                    </div>
                  </div>

                  <StatusPill
                    label={`حالة السوق: ${marketContext.marketStatus}`}
                    tone={marketContext.marketStatusTone}
                  />
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <MetricMiniCard
                    icon={FireIcon}
                    title="أقرب حملة لفك القفل"
                    value={marketContext.nearestUnlockCampaign}
                    subvalue={`${marketContext.nearestUnlockProgress}%`}
                  />
                  <MetricMiniCard
                    icon={BoltIcon}
                    title="زخم السوق"
                    value="مرتفع"
                    subvalue="+18%"
                  />
                  <MetricMiniCard
                    icon={BanknotesIcon}
                    title="فرصة الإيراد"
                    value="قوية"
                    subvalue="مباشرة"
                  />
                </div>
              </div>

              {DEMO_MODE ? (
                <div className="rounded-3xl border border-emerald-200 bg-gradient-to-l from-emerald-50 via-white to-white p-5 shadow-sm">
                  <div className="flex h-full flex-col justify-between">
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-right">
                        <div className="text-xs font-bold text-emerald-600">
                          Live Decision Surface
                        </div>
                        <div className="mt-1 text-lg font-black text-slate-900">
                          Revenue Impact Simulated
                        </div>
                        <p className="mt-2 text-sm leading-7 text-slate-600">
                          هذا العرض يوضح كيف يتحول الطلب الحقيقي إلى تسعير وقرارات حملات
                          ونتائج تجارية قابلة للتنفيذ.
                        </p>
                      </div>

                      <div className="rounded-2xl bg-emerald-100 p-2.5">
                        <InformationCircleIcon className="h-5 w-5 text-emerald-600" />
                      </div>
                    </div>

                    <div className="mt-5 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setIsDemoModalOpen(true)}
                        className="rounded-2xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-700"
                      >
                        كيف يعمل النظام؟
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}
            </section>

            {/* Root decision surface */}
            {isRoot ? <DecisionCard /> : <Outlet />}
          </main>
        </div>
      </div>

      {isDemoModalOpen && <DemoModal onClose={() => setIsDemoModalOpen(false)} />}
    </div>
  );
}

// ============================================================================
// HELPERS
// ============================================================================

function pageTitleFromPath(pathname) {
  const map = {
    "/merchant/campaigns": "الحملات",
    "/merchant/demand-signals": "إشارات الطلب",
    "/merchant/products": "المنتجات",
    "/merchant/pricing": "التسعير",
    "/merchant/creative": "الاستديو الإبداعي",
    "/merchant/offers": "العروض والخصومات",
    "/merchant/market-insights": "تحليل السوق (MIT)",
    "/merchant/earnings": "الأرباح",
    "/merchant/analytics": "التحليلات",
    "/merchant/dashboard": "لوحة التاجر",
  };

  return map[pathname] || "مركز القرار";
}

// ============================================================================
// UI PIECES
// ============================================================================

function QuickPill({ icon: Icon, label, tone = "neutral" }) {
  const tones = {
    success: "border-emerald-200 bg-emerald-50 text-emerald-700",
    warning: "border-amber-200 bg-amber-50 text-amber-700",
    neutral: "border-slate-200 bg-white text-slate-700",
  };

  return (
    <div
      className={[
        "inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-bold shadow-sm",
        tones[tone],
      ].join(" ")}
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </div>
  );
}

function StatusPill({ label, tone = "success" }) {
  const tones = {
    success: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
    warning: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
    danger: "bg-red-50 text-red-700 ring-1 ring-red-200",
    neutral: "bg-slate-50 text-slate-700 ring-1 ring-slate-200",
  };

  return (
    <div className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-bold ${tones[tone]}`}>
      {label}
    </div>
  );
}

function MetricMiniCard({ icon: Icon, title, value, subvalue }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:bg-white hover:shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="rounded-2xl bg-white p-2 shadow-sm">
          <Icon className="h-4 w-4 text-slate-700" />
        </div>

        <div className="text-right">
          <div className="text-xs font-bold text-slate-400">{title}</div>
          <div className="mt-1 text-sm font-extrabold text-slate-900">{value}</div>
          <div className="mt-1 text-xs font-semibold text-emerald-600">{subvalue}</div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// Demo Watermark
// ============================================================================

function DemoWatermark() {
  return (
    <div className="pointer-events-none fixed left-3 top-3 z-[60] select-none">
      <div className="rounded-xl border border-white/40 bg-black/5 px-3 py-1.5 text-xs font-semibold text-slate-600 backdrop-blur-sm">
        Core4.AI • Decision Intelligence Preview
      </div>
    </div>
  );
}

// ============================================================================
// Demo Modal
// ============================================================================

function DemoModal({ onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="إغلاق"
        className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-2xl overflow-hidden rounded-[28px] border border-white/20 bg-white shadow-2xl">
        <div className="bg-gradient-to-l from-emerald-600 via-emerald-500 to-emerald-400 px-6 py-5 text-white">
          <div className="flex items-start justify-between gap-3">
            <button
              type="button"
              className="rounded-xl bg-white/15 p-2 transition hover:bg-white/20"
              onClick={onClose}
            >
              <XMarkIcon className="h-5 w-5" />
            </button>

            <div className="text-right">
              <div className="text-xs font-bold text-emerald-100">
                Core4.AI Decision Engine
              </div>
              <h3 className="mt-1 text-2xl font-black tracking-tight">
                كيف يعمل سطح القرار؟
              </h3>
            </div>
          </div>
        </div>

        <div className="p-6">
          <p className="text-right text-sm leading-8 text-slate-600">
            هذا النظام لا يعتمد على عرض تقارير ثابتة فقط، بل يبني طبقة قرار
            للتاجر اعتمادًا على الطلب الفعلي، قابلية السوق، وإمكانية تحقيق إيراد
            أعلى مع حماية من التقلبات.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <ModalFeatureCard
              icon={SignalIcon}
              title="إشارات الطلب الفعلية"
              desc="قرارات مبنية على اهتمام وتجميع حقيقي للمشترين."
            />
            <ModalFeatureCard
              icon={ArrowTrendingUpIcon}
              title="مرونة السوق"
              desc="فهم التغير في السلوك والقدرة على الاستجابة بذكاء."
            />
            <ModalFeatureCard
              icon={BanknotesIcon}
              title="تأثير الإيرادات"
              desc="كل اقتراح قرار مرتبط بأثر مالي متوقع وليس مجرد رأي."
            />
            <ModalFeatureCard
              icon={BoltIcon}
              title="الحوكمة والحماية"
              desc="منع القفزات الخطرة أو القرارات التي تضر الثقة أو الربحية."
            />
          </div>

          <div className="mt-6 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-right">
            <div className="text-sm font-bold text-emerald-700">
              النتيجة
            </div>
            <div className="mt-1 text-sm leading-7 text-slate-700">
              التاجر يرى أين يتشكل السوق، متى يطلق الحملة، وكيف يضبط التسعير،
              وما القرار التالي الأكثر جدوى.
            </div>
          </div>

          <div className="mt-6 flex justify-start">
            <button
              type="button"
              onClick={onClose}
              className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
            >
              إغلاق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ModalFeatureCard({ icon: Icon, title, desc }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="rounded-2xl bg-white p-2 shadow-sm">
          <Icon className="h-5 w-5 text-emerald-600" />
        </div>

        <div className="text-right">
          <div className="text-sm font-black text-slate-900">{title}</div>
          <div className="mt-1 text-sm leading-7 text-slate-600">{desc}</div>
        </div>
      </div>
    </div>
  );
}