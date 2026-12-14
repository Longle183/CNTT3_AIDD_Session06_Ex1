import {useEffect, useState} from 'react';
import {formatDateVN} from './utils/date.js';

const empty = {roomId: '1', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};

export default function BookingForm({preset}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(() => ({
    ...empty,
    ...(preset?.roomId ? {roomId: String(preset.roomId)} : {}),
    ...(preset?.date ? {date: preset.date} : {}),
  }));
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    fetch('/api/rooms')
      .then((response) => response.json())
      .then(setRooms)
      .catch(() => {
        setIsError(true);
        setMessage('Không thể tải danh sách phòng');
      });
  }, []);

  useEffect(() => {
    if (!preset) return;
    setForm((prev) => ({
      ...prev,
      ...(preset.roomId ? {roomId: String(preset.roomId)} : {}),
      ...(preset.date ? {date: preset.date} : {}),
    }));
    setMessage('');
    setIsError(false);
  }, [preset]);

  const field = (name) => ({
    value: form[name],
    onChange: (event) => setForm({...form, [name]: event.target.value}),
  });

  const submit = async (event) => {
    event.preventDefault();
    setMessage('');
    setIsError(false);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify(form),
      });
      const result = await response.json();
      setIsError(!response.ok);
      setMessage(response.ok ? 'Đã đặt phòng' : result.error);
      if (response.ok) {
        setForm((prev) => ({...prev, title: ''}));
      }
    } catch {
      setIsError(true);
      setMessage('Không thể kết nối máy chủ');
    }
  };

  return (
    <form className="card booking-form" onSubmit={submit}>
      <label className="form-field">
        <span className="form-label">Phòng</span>
        <select className="form-control" {...field('roomId')}>
          {rooms.map((room) => (
            <option key={room.id} value={room.id}>
              {room.name}
            </option>
          ))}
        </select>
      </label>

      <label className="form-field">
        <span className="form-label">Nội dung</span>
        <input className="form-control" placeholder="Nhập nội dung cuộc họp" {...field('title')} />
      </label>

      <label className="form-field">
        <span className="form-label">Ngày ({formatDateVN(form.date)})</span>
        <input className="form-control" type="date" {...field('date')} />
      </label>

      <div className="form-row">
        <label className="form-field">
          <span className="form-label">Từ</span>
          <input className="form-control" type="time" {...field('startTime')} />
        </label>

        <label className="form-field">
          <span className="form-label">Đến</span>
          <input className="form-control" type="time" {...field('endTime')} />
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          Đặt phòng
        </button>
      </div>

      {message && <p className={isError ? 'feedback-error' : 'feedback-success'}>{message}</p>}
    </form>
  );
}
