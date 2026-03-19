import React, { useEffect, useMemo, useState } from "react";

const API_BASE = "http://localhost:5000/api";

function formatYears(n) {
  if (typeof n !== "number" || Number.isNaN(n)) return "";
  return `${n} year${n === 1 ? "" : "s"}`;
}

function toDateInputValue(date) {
  const pad = (x) => String(x).padStart(2, "0");
  const yyyy = date.getFullYear();
  const mm = pad(date.getMonth() + 1);
  const dd = pad(date.getDate());
  return `${yyyy}-${mm}-${dd}`;
}

export default function DentistBooking() {
  const [dentists, setDentists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedDentist, setSelectedDentist] = useState(null);

  const [patientName, setPatientName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [appointmentDate, setAppointmentDate] = useState(
    toDateInputValue(new Date())
  );
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(`${API_BASE}/dentists`);
        if (!res.ok) throw new Error(`Failed to fetch dentists (${res.status})`);
        const data = await res.json();
        if (!cancelled) setDentists(Array.isArray(data) ? data : []);
      } catch (e) {
        if (!cancelled) setError(e?.message || "Failed to fetch dentists");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const styles = useMemo(
    () => ({
      page: {
        maxWidth: 1100,
        margin: "0 auto",
        padding: "24px 16px 48px",
      },
      header: {
        display: "flex",
        alignItems: "baseline",
        justifyContent: "space-between",
        gap: 12,
        marginBottom: 16,
      },
      title: { margin: 0, fontSize: 28, letterSpacing: -0.2 },
      subtitle: { margin: 0, color: "#555", fontSize: 14 },
      grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: 14,
        marginTop: 12,
      },
      card: {
        border: "1px solid #e8e8e8",
        borderRadius: 14,
        overflow: "hidden",
        background: "white",
        boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
        display: "flex",
        flexDirection: "column",
        minHeight: 320,
      },
      photoWrap: {
        height: 170,
        background: "linear-gradient(135deg, #f2f4ff, #f8f8f8)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      },
      photo: { width: "100%", height: "100%", objectFit: "cover" },
      placeholder: {
        width: 92,
        height: 92,
        borderRadius: "50%",
        background: "#ffffff",
        border: "1px solid #e9e9e9",
        display: "grid",
        placeItems: "center",
        color: "#777",
        fontWeight: 700,
      },
      cardBody: { padding: 14, display: "flex", flexDirection: "column" },
      name: { margin: "2px 0 6px", fontSize: 18 },
      meta: { margin: "4px 0", color: "#444", fontSize: 13 },
      badgeRow: { display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 },
      badge: {
        fontSize: 12,
        padding: "6px 10px",
        borderRadius: 999,
        background: "#f5f7ff",
        border: "1px solid #e6eaff",
        color: "#2a3cff",
        fontWeight: 600,
      },
      buttonRow: { marginTop: 12 },
      button: (active) => ({
        width: "100%",
        border: "none",
        borderRadius: 12,
        padding: "10px 12px",
        cursor: "pointer",
        background: active ? "#1b5cff" : "#111",
        color: "white",
        fontWeight: 700,
      }),
      info: {
        marginTop: 12,
        padding: 12,
        borderRadius: 12,
        background: "#f7f7f7",
        border: "1px solid #eee",
        color: "#333",
      },
      formWrap: {
        marginTop: 18,
        border: "1px solid #e8e8e8",
        borderRadius: 14,
        overflow: "hidden",
        background: "white",
        boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
      },
      formHeader: {
        padding: "14px 16px",
        background: "linear-gradient(135deg, #f2f6ff, #ffffff)",
        borderBottom: "1px solid #eee",
      },
      formTitle: { margin: 0, fontSize: 16 },
      formSub: { margin: "6px 0 0", color: "#555", fontSize: 13 },
      form: { padding: 16 },
      fields: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 12,
      },
      label: { display: "block", fontSize: 12, color: "#333", marginBottom: 6 },
      input: {
        width: "100%",
        padding: "10px 10px",
        borderRadius: 10,
        border: "1px solid #ddd",
        outline: "none",
      },
      actions: { display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" },
      primaryBtn: (disabled) => ({
        border: "none",
        borderRadius: 12,
        padding: "10px 14px",
        cursor: disabled ? "not-allowed" : "pointer",
        background: disabled ? "#9bb6ff" : "#1b5cff",
        color: "white",
        fontWeight: 800,
      }),
      secondaryBtn: {
        border: "1px solid #ddd",
        borderRadius: 12,
        padding: "10px 14px",
        cursor: "pointer",
        background: "white",
        color: "#111",
        fontWeight: 700,
      },
      smallError: { color: "#b00020", marginTop: 10, fontSize: 13 },
    }),
    []
  );

  async function submitAppointment(e) {
    e.preventDefault();
    if (!selectedDentist) return;

    try {
      setSubmitting(true);
      const payload = {
        patientName: patientName.trim(),
        age: Number(age),
        gender: gender.trim(),
        appointmentDate: new Date(appointmentDate).toISOString(),
        dentistName: selectedDentist.name,
        clinicName: selectedDentist.clinicName,
      };

      const res = await fetch(`${API_BASE}/appointments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const msg = await res.json().catch(() => null);
        throw new Error(msg?.message || `Failed to book appointment (${res.status})`);
      }

      alert("Appointment booked");
      setPatientName("");
      setAge("");
      setGender("");
      setAppointmentDate(toDateInputValue(new Date()));
      setSelectedDentist(null);
    } catch (e2) {
      alert(e2?.message || "Failed to book appointment");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Find a Dentist</h1>
        <p style={styles.subtitle}>Book an appointment in seconds</p>
      </div>

      {loading && <div style={styles.info}>Loading dentists…</div>}
      {!loading && error && <div style={styles.info}>{error}</div>}
      {!loading && !error && dentists.length === 0 && (
        <div style={styles.info}>No dentists found. Add one from your backend.</div>
      )}

      <div style={styles.grid}>
        {dentists.map((d) => {
          const active = selectedDentist?._id === d._id;
          return (
            <div key={d._id} style={styles.card}>
              <div style={styles.photoWrap}>
                {d.photo ? (
                  <img src={d.photo} alt={d.name} style={styles.photo} />
                ) : (
                  <div style={styles.placeholder}>
                    {(d.name || "D").slice(0, 1).toUpperCase()}
                  </div>
                )}
              </div>

              <div style={styles.cardBody}>
                <h3 style={styles.name}>{d.name}</h3>
                <p style={styles.meta}>
                  <strong>Qualification:</strong> {d.qualification}
                </p>
                <p style={styles.meta}>
                  <strong>Experience:</strong> {formatYears(d.experience)}
                </p>
                <p style={styles.meta}>
                  <strong>Clinic:</strong> {d.clinicName}
                </p>

                <div style={styles.badgeRow}>
                  {d.location ? <span style={styles.badge}>{d.location}</span> : null}
                </div>

                <div style={styles.buttonRow}>
                  <button
                    type="button"
                    style={styles.button(active)}
                    onClick={() => {
                      setSelectedDentist(d);
                      const el = document.getElementById("booking-form");
                      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                  >
                    Book Appointment
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selectedDentist && (
        <div id="booking-form" style={styles.formWrap}>
          <div style={styles.formHeader}>
            <h2 style={styles.formTitle}>Book Appointment</h2>
            <p style={styles.formSub}>
              For <strong>{selectedDentist.name}</strong> at{" "}
              <strong>{selectedDentist.clinicName}</strong>
            </p>
          </div>

          <form style={styles.form} onSubmit={submitAppointment}>
            <div style={styles.fields}>
              <div>
                <label style={styles.label}>Patient Name</label>
                <input
                  style={styles.input}
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Enter patient name"
                  required
                />
              </div>

              <div>
                <label style={styles.label}>Age</label>
                <input
                  style={styles.input}
                  type="number"
                  min="0"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="e.g. 24"
                  required
                />
              </div>

              <div>
                <label style={styles.label}>Gender</label>
                <select
                  style={styles.input}
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  required
                >
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label style={styles.label}>Appointment Date</label>
                <input
                  style={styles.input}
                  type="date"
                  value={appointmentDate}
                  onChange={(e) => setAppointmentDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <div style={styles.actions}>
              <button
                type="submit"
                style={styles.primaryBtn(submitting)}
                disabled={submitting}
              >
                {submitting ? "Booking..." : "Confirm Booking"}
              </button>
              <button
                type="button"
                style={styles.secondaryBtn}
                onClick={() => setSelectedDentist(null)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

