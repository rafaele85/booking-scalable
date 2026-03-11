import { useState, useEffect } from 'react';
import { listRooms } from './api';
import { CreateRoomForm } from './CreatRoomForm';

type Room = { roomId: string; name: string; maxOccupancy: number };

export const App = () => {
  const [rooms, setRooms] = useState<Room[]>([]);

  const loadRooms = async () => {
    const data = await listRooms();
    setRooms(data);
  };

  useEffect(() => { 
    void loadRooms(); 
  }, []);

  return (
    <div>
      <h1>Booking</h1>
      <CreateRoomForm onCreated={loadRooms} />
      <CreateReservationForm rooms={rooms} onCreated={loadRooms} />
      <h2>Rooms</h2>
      <ul>
        {rooms.map((r) => (
          <li key={r.roomId}>{r.name} (max: {r.maxOccupancy})</li>
        ))}
      </ul>
    </div>
  );
};