import { useState } from 'react';
import { createRoom } from './api';

export const CreateRoomForm = ({ onCreated }: { onCreated: () => void }) => {
  const [name, setName] = useState('');
  const [maxOccupancy, setMaxOccupancy] = useState(1);

  const handleSubmit = async () => {
    await createRoom({ name, maxOccupancy });
    setName('');
    setMaxOccupancy(1);
    onCreated();
  };

  return (
    <div>
      <h2>Create Room</h2>
      <input placeholder="Room name" value={name} onChange={(e) => setName(e.target.value)} />
      <input type="number" min={1} value={maxOccupancy} onChange={(e) => setMaxOccupancy(Number(e.target.value))} />
      <button onClick={handleSubmit}>Create</button>
    </div>
  );
};