import React, { useState } from "react";
import DentistBooking from "./DentistBooking";
import AdminAppointments from "./AdminAppointments";

export default function App() {
  const [page, setPage] = useState("dentists");

  return (
    <div>
      <div
        className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur"
      >
        <div
          className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3"
        >
          <div className="text-sm font-extrabold tracking-tight text-gray-900 sm:text-base">
            Dentist App
          </div>

          <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-white p-1 shadow-sm">
            <button
              type="button"
              className={[
                "rounded-full px-4 py-2 text-sm font-semibold transition",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
                page === "dentists"
                  ? "bg-gray-900 text-white shadow-sm"
                  : "text-gray-700 hover:bg-gray-50",
              ].join(" ")}
              onClick={() => setPage("dentists")}
            >
              Dentists
            </button>
            <button
              type="button"
              className={[
                "rounded-full px-4 py-2 text-sm font-semibold transition",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
                page === "admin"
                  ? "bg-gray-900 text-white shadow-sm"
                  : "text-gray-700 hover:bg-gray-50",
              ].join(" ")}
              onClick={() => setPage("admin")}
            >
              Admin
            </button>
          </div>
        </div>
      </div>

      {page === "admin" ? <AdminAppointments /> : <DentistBooking />}
    </div>
  );
}
