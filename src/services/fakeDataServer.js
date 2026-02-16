import io from 'socket.io-client';

const socket = io('http://localhost:3001');

const getRandomUsage = (min, max) => Math.random() * (max - min) + min;

const emitFakeData = () => {
  const data = {
    current: getRandomUsage(0.5, 7.5),
    cost: (getRandomUsage(0.5, 7.5) * 0.12).toFixed(2),
    time: new Date().toISOString(),
    devices: {
      ac: getRandomUsage(0.8, 3),
      fridge: getRandomUsage(0.1, 0.5),
      tv: getRandomUsage(0.05, 0.3),
      oven: getRandomUsage(0, 2.2),
      washer: getRandomUsage(0, 1.8),
      lights: getRandomUsage(0.1, 0.8)
    }
  };
  socket.emit('usageUpdate', data);

  if (Math.random() < 0.05) {  // 5% chance each update
    socket.emit('alert', {
      type: Math.random() < 0.6 ? 'highUsage' : 'billDue',
      message: Math.random() < 0.6 ? 'AC usage is 30% higher!' : 'Bill due in 3 days'
    });
  }
};

export const startFakeDataServer = () => {
  setInterval(emitFakeData, 2000);  // Every 2 seconds
  console.log('🔌 Fake data server is running!');
};