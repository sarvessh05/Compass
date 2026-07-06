import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import Cockpit from "./pages/Cockpit";
import ProductionFloor from "./pages/ProductionFloor";
import OnboardingLayout from "./pages/onboarding/OnboardingLayout";
import Welcome from "./pages/onboarding/Welcome";
import Profile from "./pages/onboarding/Profile";
import Model from "./pages/onboarding/Model";
import Branding from "./pages/onboarding/Branding";
import Team from "./pages/onboarding/Team";
import Preferences from "./pages/onboarding/Preferences";
import Import from "./pages/onboarding/Import";
import Ready from "./pages/onboarding/Ready";
import CustomerDetail from "./pages/customers/CustomerDetail";
import InventoryDetail from "./pages/inventory/InventoryDetail";
import ProductDetail from "./pages/products/ProductDetail";
import OrderDetail from "./pages/orders/OrderDetail";
import PurchaseOrderDetail from "./pages/purchase-orders/PurchaseOrderDetail";
import QuotationDetail from "./pages/quotations/QuotationDetail";
import { ThemeProvider } from "./components/ThemeProvider";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { CommandPalette } from "./components/CommandPalette";

const queryClient = new QueryClient();

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/cockpit" element={<Cockpit />} />
              <Route path="/production/floor" element={<ProductionFloor />} />
              
              <Route path="/onboarding" element={<OnboardingLayout />}>
                <Route index element={<Navigate to="welcome" replace />} />
                <Route path="welcome" element={<Welcome />} />
                <Route path="profile" element={<Profile />} />
                <Route path="model" element={<Model />} />
                <Route path="branding" element={<Branding />} />
                <Route path="team" element={<Team />} />
                <Route path="preferences" element={<Preferences />} />
                <Route path="import" element={<Import />} />
                <Route path="ready" element={<Ready />} />
              </Route>

              <Route path="/customers/:customerId" element={<CustomerDetail />} />
              <Route path="/inventory/:productId" element={<InventoryDetail />} />
              <Route path="/products/:productId" element={<ProductDetail />} />
              <Route path="/orders/:orderId" element={<OrderDetail />} />
              <Route path="/purchase-orders/:poId" element={<PurchaseOrderDetail />} />
              <Route path="/quotations/:quoteId" element={<QuotationDetail />} />

              {/* Catch-all redirect */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            
            {/* Global floating layers */}
            <CommandPalette />
          </BrowserRouter>
        </QueryClientProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
