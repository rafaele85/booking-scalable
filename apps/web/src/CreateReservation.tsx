import { useState } from 'react';
import { createReservation } from './api';

type Room = { roomId: string; name: string; maxOccupancy: number };

export const CreateReservationForm = ({ rooms, onCreated }: { rooms: Room[]; onCreated: () => void }) => {
  const [roomId, setRoomId] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');

  const handleSubmit = async () => {
    const reservationId = crypto.randomUUID();
    await createReservation({ roomId, reservationId, checkIn, checkOut });
    onCreated();
  };

  return (
    <div>
      <h2>Create Reservation</h2>
      <select value={roomId} onChange={(e) => setRoomId(e.target.value)}>
        <option value="">Select room</option>
        {rooms.map((r) => (
          <option key={r.roomId} value={r.roomId}>{r.name}</option>
        ))}
      </select>
      <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
      <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
      <button onClick={handleSubmit}>Reserve</button>
    </div>
  );
};