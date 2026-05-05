import React, { lazy, Suspense } from "react";
import { Outlet } from "react-router-dom";
const CustomerNavBar = lazy(
  () => import("../../components/Navbars/CustomerNavBar"),
);

const CustomerLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Suspense
        fallback={
          <div className="h-20 w-full bg-white border-b animate-pulse" />
        }
      >
        <CustomerNavBar />
      </Suspense>
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
      <footer className="py-6 text-center text-gray-400 text-sm border-t border-gray-100 bg-white">
        &copy; {new Date().getFullYear()} Omni Nexus. All rights reserved.
      </footer>
    </div>
  );
};

export default CustomerLayout;
