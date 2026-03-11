const BASE = 'http://192.168.2.135:3000';

export const listRooms = async () => {
    const res = await fetch(`${BASE}/booking/rooms`);
    return res.json();
};
  
export const createRoom = async (body: { name: string; maxOccupancy: number }) => {
    const res = await fetch(`${BASE}/booking/rooms`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    return res.json();
};