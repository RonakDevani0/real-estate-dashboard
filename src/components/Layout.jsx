import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function Layout() {
  return (
    <div className="h-screen overflow-hidden">
        {/* Header */}
        <Header />

      {/* Main Area */}
      <div className="flex h-screen ">
        
        {/* Sidebar */}
        <Sidebar />

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-gray-100 p-4">
          <Outlet />
        </main>

      </div>
    </div>
  );
}