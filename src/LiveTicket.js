function LiveTicket({ passengerName, destination, needVipMeal }) {
  const today = new Date().toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric'
  });

  return (
    <div className="border border-danger rounded overflow-hidden">

      {/* Ticket Header */}
      <div className="bg-danger text-white px-3 py-2 d-flex justify-content-between align-items-center">
        <div>
          <div className="fw-bold">DAEWOO EXPRESS</div>
          <div style={{ fontSize: 11, opacity: 0.7 }}>BOARDING PASS</div>
        </div>
        <div className="text-end">
          <div style={{ fontSize: 10, opacity: 0.6 }}>TICKET NO.</div>
          <div className="fw-bold" style={{ fontFamily: 'monospace' }}>DWX-2026-0042</div>
        </div>
      </div>

      {/* Route Band */}
      <div className="bg-dark text-white px-3 py-2 d-flex align-items-center gap-2">
        <div>
          <div className="fw-bold fs-4">ISB</div>
          <div style={{ fontSize: 11, opacity: 0.5 }}>Islamabad</div>
        </div>
        <div className="flex-grow-1 text-center text-danger fw-bold fs-5">➤</div>
        <div className="text-end">
          <div className="fw-bold fs-4">{destination.code}</div>
          <div style={{ fontSize: 11, opacity: 0.5 }}>{destination.value}</div>
        </div>
      </div>

      {/* Ticket Body */}
      <div className="bg-white px-3 pt-3">

        {/* Passenger Name */}
        <div className="mb-3">
          <div style={{ fontSize: 10, color: '#999', textTransform: 'uppercase', letterSpacing: 1 }}>
            Passenger Name
          </div>
          <div className="fw-bold fs-5" style={{ textTransform: 'uppercase', letterSpacing: 1 }}>
            {passengerName.trim() || (
              <span className="text-muted fst-italic fw-normal" style={{ fontSize: 14 }}>
                Enter name above...
              </span>
            )}
          </div>
        </div>

        {/* Info Grid */}
        <div className="row g-2 mb-3">
          {[
            { label: 'Date',      value: today },
            { label: 'Departure', value: destination.dep },
            { label: 'Arrival',   value: destination.arr },
            { label: 'Seat',      value: destination.seat, highlight: true },
            { label: 'Class',     value: 'Business' },
            { label: 'Platform',  value: '3B' },
          ].map(({ label, value, highlight }) => (
            <div className="col-4" key={label}>
              <div style={{ fontSize: 9, color: '#aaa', textTransform: 'uppercase', letterSpacing: 1 }}>
                {label}
              </div>
              <div
                className={highlight ? 'text-danger fw-bold fs-5' : 'fw-semibold'}
                style={{ fontSize: highlight ? undefined : 13 }}
              >
                {value}
              </div>
            </div>
          ))}
        </div>

        {/* Perforation Line */}
        <div className="border-top border-dashed my-0 mx-n3"
          style={{ borderStyle: 'dashed', borderColor: '#ccc' }}
        />
      </div>

      {/* Ticket Footer */}
      <div className="bg-white px-3 py-2 d-flex justify-content-between align-items-center">
        <span className={`badge ${needVipMeal ? 'bg-success' : 'bg-secondary'}`}>
          {needVipMeal ? '✓ VIP Meal Included' : 'No Meal'}
        </span>
        {/* Barcode visual */}
        <div className="d-flex align-items-end gap-1">
          {[18,10,22,8,16,24,12,20,14,18,10,22].map((h, i) => (
            <div
              key={i}
              style={{ width: 2.5, height: h, background: '#222', borderRadius: 1, opacity: 0.8 }}
            />
          ))}
        </div>
      </div>

    </div>
  );
}

export default LiveTicket;