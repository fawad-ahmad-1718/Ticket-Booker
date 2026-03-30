import { useState } from 'react';
import LiveTicket from './LiveTicket';

const DESTINATIONS = [
  { value: 'Lahore',    code: 'LHR', seat: '14A', dep: '08:00 AM', arr: '12:30 PM' },
  { value: 'Karachi',   code: 'KHI', seat: '22C', dep: '09:30 AM', arr: '06:00 PM' },
  { value: 'Islamabad', code: 'ISB', seat: '07B', dep: '07:00 AM', arr: '11:00 AM' },
];

function BookingForm() {
  // ── Controlled Component State ──
  const [passengerName, setPassengerName] = useState('');
  const [destination,   setDestination]   = useState('Lahore');
  const [needVipMeal,   setNeedVipMeal]   = useState(false);
  const [submitted,     setSubmitted]     = useState(false);

  const selectedDest = DESTINATIONS.find(d => d.value === destination);
  const isNameEmpty  = passengerName.trim() === '';

  function handleSubmit(e) {
    e.preventDefault();
    if (!isNameEmpty) setSubmitted(true);
  }

  return (
    <>
      {/* ── Brand Header ── */}
      <div className="bg-danger text-white rounded-top px-4 py-3 d-flex align-items-center gap-3">
        <div>
          <h4 className="mb-0 fw-bold">🚌 Daewoo Express</h4>
          <small className="opacity-75">Pakistan's Premium Bus Service</small>
        </div>
        <span className="ms-auto badge bg-white text-danger fw-bold">LIVE</span>
      </div>

      {/* ── Form Card ── */}
      <div className="card border-top-0 rounded-top-0 shadow-sm">
        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>

            {/* FIELD 1 — Controlled Text Input */}
            <div className="mb-3">
              <label htmlFor="passengerName" className="form-label fw-semibold">
                Passenger Name
              </label>
              <input
                id="passengerName"
                type="text"
                className="form-control"
                placeholder="Enter full name as on CNIC"
                value={passengerName}
                onChange={(e) => setPassengerName(e.target.value)}
              />
              {isNameEmpty && (
                <div className="text-danger small mt-1">
                  ⚠️ Name is required to confirm booking
                </div>
              )}
            </div>

            {/* FIELD 2 — Controlled Select Dropdown */}
            <div className="mb-3">
              <label htmlFor="destination" className="form-label fw-semibold">
                Destination
              </label>
              <select
                id="destination"
                className="form-select"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              >
                {DESTINATIONS.map(d => (
                  <option key={d.value} value={d.value}>{d.value}</option>
                ))}
              </select>
            </div>

            {/* FIELD 3 — Controlled Checkbox */}
            <div className="mb-4">
              <div className="form-check">
                <input
                  id="needVipMeal"
                  type="checkbox"
                  className="form-check-input"
                  checked={needVipMeal}
                  onChange={(e) => setNeedVipMeal(e.target.checked)}
                />
                <label htmlFor="needVipMeal" className="form-check-label fw-semibold">
                  Need VIP Meal? <span className="badge bg-warning text-dark">Premium</span>
                </label>
              </div>
            </div>

            {/* Submit Button — disabled when name is empty */}
            <button
              type="submit"
              className="btn btn-danger w-100 fw-bold"
              disabled={isNameEmpty}
            >
              Confirm Booking →
            </button>

            {submitted && (
              <div className="alert alert-success mt-3 mb-0">
                ✅ Booking confirmed for <strong>{passengerName}</strong> to <strong>{destination}</strong>!
              </div>
            )}
          </form>

          {/* ── Divider ── */}
          <hr className="my-4" />
          <p className="text-muted text-center small text-uppercase fw-semibold mb-3">
            Live Ticket Preview
          </p>

          {/* ── Live Ticket ── */}
          <LiveTicket
            passengerName={passengerName}
            destination={selectedDest}
            needVipMeal={needVipMeal}
          />
        </div>
      </div>
    </>
  );
}

export default BookingForm;