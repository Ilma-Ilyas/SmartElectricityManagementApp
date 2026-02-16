const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

const getRandomValue = (min, max) => Math.random() * (max - min) + min;

io.on('connection', (socket) => {
  console.log('A user connected');

  // Real-time usage updates
  setInterval(() => {
    const data = {
      current: getRandomValue(0.5, 7.5),
      cost: (getRandomValue(0.5, 7.5) * 0.12).toFixed(2),
      time: new Date().toISOString(),
      devices: {
        ac: getRandomValue(0.8, 3),
        fridge: getRandomValue(0.1, 0.5),
        tv: getRandomValue(0.05, 0.3),
        oven: getRandomValue(0, 2.2),
        washer: getRandomValue(0, 1.8),
        lights: getRandomValue(0.1, 0.8)
      }
    };
    socket.emit('usageUpdate', data);
  }, 2000);

  // Bill updates
  socket.emit('billUpdate', {
    bills: [
      { month: 'Jan', amount: 120.50, dueDate: '2024-02-15', status: 'Paid' },
      { month: 'Feb', amount: 145.75, dueDate: '2024-03-15', status: 'Due' },
    ]
  });

  // Analytics updates
  socket.emit('analyticsUpdate', {
    patterns: [
      { time: '00:00', usage: 1.2 },
      { time: '04:00', usage: 0.8 },
      { time: '08:00', usage: 2.5 },
      { time: '12:00', usage: 4.2 },
      { time: '16:00', usage: 3.7 },
      { time: '20:00', usage: 5.1 }
    ],
    devices: [
      { name: 'AC', value: 45 },
      { name: 'Refrigerator', value: 20 },
      { name: 'Lighting', value: 15 },
      { name: 'Others', value: 20 }
    ],
    tips: [
      { title: 'Adjust AC', description: 'Set temperature 2°F higher', savingPotential: 15 },
      { title: 'LED Bulbs', description: 'Replace old bulbs with LEDs', savingPotential: 10 }
    ]
  });

  // Random alerts
  if (Math.random() < 0.1) { // 10% chance each connection
    socket.emit('alert', {
      type: Math.random() < 0.6 ? 'highUsage' : 'billDue',
      message: Math.random() < 0.6 ? 'AC usage is 30% higher!' : 'Bill due in 3 days'
    });
  }

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

server.listen(3001, () => {
  console.log('Fake server listening on port 3001');
});