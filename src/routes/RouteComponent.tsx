import { BrowserRouter, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";

import FrontLayout from "../layouts/Frontlayout";

// Lazy Loaded Pages
const Home = lazy(() => import("../(__frontend)/pages/home/Home"));
const ContactUs = lazy(() => import("../(__frontend)/pages/contact-us/ContactUs"));
const LegalDocuments = lazy(() => import("../(__frontend)/pages/legal-documents/LegalDocuments"));
const Regulation = lazy(() => import("../(__frontend)/pages/regulation/Regulation"));
const HelpCenter = lazy(() => import("../(__frontend)/pages/help-center/HelpCenter"));
const Withdrawal = lazy(() => import("../(__frontend)/pages/withdrawal/Wthdrawal"));
const Funding = lazy(() => import("../(__frontend)/pages/funding/Funding"));
const TradingHours = lazy(() => import("../(__frontend)/pages/trading-hours/TradingHours"));
const RangeOfProducts = lazy(() => import("../(__frontend)/pages/range-of-products/RangeOfProducts"));
const SpreadsCommissions = lazy(() => import("../(__frontend)/pages/spreads-commissions/SpreadsCommissions"));
const CybersecurityScams = lazy(() => import("../(__frontend)/pages/cybersecurity-scams/CybersecurityScams"));
const LaunchWebTrader = lazy(() => import("../(__frontend)/pages/launch-web-trader/LaunchWebTrader"));
const AccountsOverview = lazy(() => import("../(__frontend)/pages/accounts-overview/AccountsOverview"));
const OpenAcount = lazy(() => import("../(__frontend)/pages/open-account/OpenAccount"));
const Login = lazy(() => import("../(__frontend)/pages/login/Login"));
const Signup = lazy(() => import("../(__frontend)/pages/signup/Signup"));

function Loader() {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ height: "100vh" }}
    >
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
}

function RouteComponent() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<FrontLayout />}>
            <Route index element={<Home />} />
            <Route path="contact-us" element={<ContactUs />} />
            <Route path="legal-documents" element={<LegalDocuments />} />
            <Route path="regulation" element={<Regulation />} />
            <Route path="help-center" element={<HelpCenter />} />
            <Route path="withdrawal" element={<Withdrawal />} />
            <Route path="funding" element={<Funding />} />
            <Route path="trading-hours" element={<TradingHours />} />
            <Route path="range-of-products" element={<RangeOfProducts />} />
            <Route path="spreads-commissions" element={<SpreadsCommissions />} />
            <Route path="cybersecurity-scams" element={<CybersecurityScams />} />
            <Route path="launch-web-trader" element={<LaunchWebTrader />} />
            <Route path="accounts-overview" element={<AccountsOverview />} />
            <Route path="open-account" element={<OpenAcount />} />
            <Route path="login" element={<Login />} />
            <Route path="broker-login" element={<Login />} />
            <Route path="register" element={<Signup />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default RouteComponent;