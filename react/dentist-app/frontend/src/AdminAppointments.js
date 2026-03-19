import React, { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api/appointments";

function formatDate(value) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleString();
}

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`Failed to fetch appointments (${res.status})`);
        const data = await res.json();
        if (!cancelled) setAppointments(Array.isArray(data) ? data : []);
      } catch (e) {
        if (!cancelled) setError(e?.message || "Failed to fetch appointments");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="text-2xl font-bold tracking-tight">Admin · Appointments</h1>
      <p className="mt-2 text-sm text-gray-600">All booked appointments.</p>

      {loading && (
        <div className="mt-4 rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm text-gray-800">
          Loading...
        </div>
      )}

      {!loading && error && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          {error}
        </div>
      )}

      {!loading && !error && appointments.length === 0 && (
        <div className="mt-4 rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm text-gray-800">
          No appointments
        </div>
      )}

      {!loading && !error && appointments.length > 0 && (
        <div className="mt-5 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="w-full overflow-x-auto">
            <table className="min-w-[820px] w-full border-collapse">
              <thead>
                <tr className="bg-gray-50 text-left text-xs font-semibold uppercase tracking-wide text-gray-700">
                  <th className="border-b border-gray-200 px-4 py-3">Patient Name</th>
                  <th className="border-b border-gray-200 px-4 py-3">Age</th>
                  <th className="border-b border-gray-200 px-4 py-3">Gender</th>
                  <th className="border-b border-gray-200 px-4 py-3">
                    Appointment Date
                  </th>
                  <th className="border-b border-gray-200 px-4 py-3">Dentist Name</th>
                  <th className="border-b border-gray-200 px-4 py-3">Clinic Name</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((a) => (
                  <tr
                    key={a._id || `${a.patientName}-${a.appointmentDate}`}
                    className="odd:bg-white even:bg-gray-50"
                  >
                    <td className="border-b border-gray-100 px-4 py-3 text-sm text-gray-900">
                      {a.patientName || <span className="text-gray-400">—</span>}
                    </td>
                    <td className="border-b border-gray-100 px-4 py-3 text-sm text-gray-900">
                      {typeof a.age === "number" ? a.age : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="border-b border-gray-100 px-4 py-3 text-sm text-gray-900">
                      {a.gender || <span className="text-gray-400">—</span>}
                    </td>
                    <td className="border-b border-gray-100 px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                      {formatDate(a.appointmentDate) || (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="border-b border-gray-100 px-4 py-3 text-sm text-gray-900">
                      {a.dentistName || <span className="text-gray-400">—</span>}
                    </td>
                    <td className="border-b border-gray-100 px-4 py-3 text-sm text-gray-900">
                      {a.clinicName || <span className="text-gray-400">—</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

