import {useState} from 'react';
import BookingForm from './BookingForm.jsx';
import MyBookingsPage from './MyBookingsPage.jsx';
import RoomsPage from './RoomsPage.jsx';

const NAV_ITEMS = [
  {id: 'booking', label: 'Đặt phòng'},
  {id: 'rooms', label: 'Phòng họp'},
  {id: 'my-bookings', label: 'Lịch của tôi'},
];

export default function App() {
  const [activeTab, setActiveTab] = useState('booking');
  const [roomsDate, setRoomsDate] = useState('2026-12-14');
  const [bookingPreset, setBookingPreset] = useState(null);

  const handleBookRoom = (roomId, date) => {
    setBookingPreset({roomId, date, key: Date.now()});
    setActiveTab('booking');
  };

  return (
    <div className="app-shell">
      <header className="top-nav">
        <div className="top-nav-inner">
          <span className="brand-title">Đặt phòng họp</span>
          <nav className="nav-links" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-link ${activeTab === item.id ? 'is-active' : ''}`}
                aria-current={activeTab === item.id ? 'page' : undefined}
                onClick={() => setActiveTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="page-container">
        {activeTab === 'booking' && (
          <section className="page-section">
            <h1 className="page-title">Đặt phòng</h1>
            <BookingForm preset={bookingPreset} />
          </section>
        )}

        {activeTab === 'rooms' && (
          <RoomsPage
            date={roomsDate}
            onDateChange={setRoomsDate}
            onBookRoom={handleBookRoom}
          />
        )}

        {activeTab === 'my-bookings' && <MyBookingsPage />}
      </main>
    </div>
  );
}
