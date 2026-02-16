// import axios from 'axios';
// import { notification } from 'antd';

// const API_URL = 'http://localhost:3001/api/support'; // Your backend server

// export const searchFAQs = async (query) => {
//   try {
//     const response = await axios.get(`${API_URL}/faqs`, { params: { q: query } });
//     return response.data;
//   } catch (error) {
//     console.error('Error fetching FAQs:', error);
//     return [];
//   }
// };

// export const submitFeedback = async (feedback) => {
//   try {
//     const response = await axios.post(`${API_URL}/feedback`, feedback);
//     notification.success({
//       message: 'Feedback Submitted',
//       description: 'Thank you for helping us improve!',
//     });
//     return response.data;
//   } catch (error) {
//     console.error('Error submitting feedback:', error);
//     notification.error({
//       message: 'Submission Failed',
//       description: 'Please try again later.',
//     });
//   }
// };

// export const startChat = () => {
//   const chatWindow = window.open('', '_blank', 'width=400,height=600');
//   const html = `
//     <html>
//       <head><title>SmartMet Support Chat</title></head>
//       <body>
//         <h3>Welcome to SmartMet Support</h3>
//         <p>An agent will be with you shortly.</p>
//         <div id="chatMessages"></div>
//         <input type="text" id="userInput" placeholder="Type your message...">
//         <button onclick="sendMessage()">Send</button>
//         <script>
//           const socket = io('http://localhost:3001/support');
//           socket.on('message', msg => {
//             const msgDiv = document.createElement('div');
//             msgDiv.textContent = msg;
//             document.getElementById('chatMessages').appendChild(msgDiv);
//           });
//           function sendMessage() {
//             const input = document.getElementById('userInput');
//             socket.emit('message', input.value);
//             input.value = '';
//           }
//         </script>
//       </body>
//     </html>
//   `;
//   chatWindow.document.write(html);
// };

// export const getTips = async () => {
//   try {
//     const response = await axios.get(`${API_URL}/tips`);
//     return response.data;
//   } catch (error) {
//     console.error('Error fetching tips:', error);
//     return [];
//   }
// };

// export const reportIssue = async (issue) => {
//   try {
//     const response = await axios.post(`${API_URL}/issues`, issue);
//     notification.info({
//       message: 'Issue Reported',
//       description: `Ticket #${response.data.ticketId} created. We'll get back to you soon.`,
//     });
//     return response.data;
//   } catch (error) {
//     console.error('Error reporting issue:', error);
//     notification.error({
//       message: 'Report Failed',
//       description: 'Please try again or contact us directly.',
//     });
//   }
// };


import axios from 'axios';
import { notification } from 'antd';

const API_URL = 'http://localhost:3001/api/support'; // Your backend server

export const searchFAQs = async (query) => {
  try {
    const response = await axios.get(`${API_URL}/faqs`, { params: { q: query } });
    return response.data;
  } catch (error) {
    console.error('Error fetching FAQs:', error);
    return [];
  }
};

export const submitFeedback = async (feedback) => {
  try {
    const response = await axios.post(`${API_URL}/feedback`, feedback);
    notification.success({
      message: 'Feedback Submitted',
      description: 'Thank you for helping us improve!',
    });
    return response.data;
  } catch (error) {
    console.error('Error submitting feedback:', error);
    notification.error({
      message: 'Submission Failed',
      description: 'Please try again later.',
    });
  }
};

export const startChat = () => {
  const chatWindow = window.open('', '_blank', 'width=400,height=600');
  const html = `
    <html>
      <head><title>SmartMet Support Chat</title></head>
      <body>
        <h3>Welcome to SmartMet Support</h3>
        <p>An agent will be with you shortly.</p>
        <div id="chatMessages"></div>
        <input type="text" id="userInput" placeholder="Type your message...">
        <button onclick="sendMessage()">Send</button>
        <script>
          const socket = io('http://localhost:3001/support');
          socket.on('message', msg => {
            const msgDiv = document.createElement('div');
            msgDiv.textContent = msg;
            document.getElementById('chatMessages').appendChild(msgDiv);
          });
          function sendMessage() {
            const input = document.getElementById('userInput');
            socket.emit('message', input.value);
            input.value = '';
          }
        </script>
      </body>
    </html>
  `;
  chatWindow.document.write(html);
};

export const getTips = async () => {
  try {
    const response = await axios.get(`${API_URL}/tips`);
    return response.data;
  } catch (error) {
    console.error('Error fetching tips:', error);
    return [];
  }
};

export const reportIssue = async (issue) => {
  try {
    const response = await axios.post(`${API_URL}/issues`, issue);
    notification.info({
      message: 'Issue Reported',
      description: `Ticket #${response.data.ticketId} created. We'll get back to you soon.`,
    });
    return response.data;
  } catch (error) {
    console.error('Error reporting issue:', error);
    notification.error({
      message: 'Report Failed',
      description: 'Please try again or contact us directly.',
    });
  }
};

// Adding missing functions
export const submitTicket = async (ticket) => {
  try {
    const response = await axios.post(`${API_URL}/tickets`, ticket);
    notification.success({
      message: 'Ticket Submitted',
      description: 'Your ticket has been submitted successfully.',
    });
    return response.data;
  } catch (error) {
    console.error('Error submitting ticket:', error);
    notification.error({
      message: 'Submission Failed',
      description: 'Please try again later.',
    });
  }
};

export const provideFeedback = async (feedback) => {
  try {
    const response = await axios.post(`${API_URL}/feedback`, feedback);
    notification.success({
      message: 'Feedback Submitted',
      description: 'Thank you for your feedback!',
    });
    return response.data;
  } catch (error) {
    console.error('Error providing feedback:', error);
    notification.error({
      message: 'Submission Failed',
      description: 'Please try again later.',
    });
  }
};
