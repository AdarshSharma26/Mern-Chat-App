# MERN Chat App

Real-time chat application with Socket.io

## Features

- Real-time messaging
- Typing indicators
- User authentication
- Private and group chats
- Responsive design with Chakra UI

## Tech Stack

- **Frontend**: React 17, Chakra UI, Socket.io-client, React Router v5
- **Backend**: Node.js, Express 5, Socket.io, JWT auth
- **Database**: MongoDB with Mongoose

## Setup

1. Clone the repository

```bash
git clone https://github.com/yourusername/mern-chat-app.git
cd mern-chat-app
```

2. Set up environment variables

```bash
cp .env.example .env
# Edit .env with your actual credentials
```

3. Build and run

```bash
npm run build    # Installs dependencies and builds frontend
npm start        # Production mode
# or
npm run server   # Development mode with nodemon
```

## Environment Variables

- `PORT`: Server port (default: 3000)
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: JWT secret key for authentication
- `NODE_ENV`: Set to "production" for production build

## API Endpoints

- `POST /api/user` - Register user
- `POST /api/user/login` - Login user
- `GET /api/user` - Get all users (protected)
- `POST /api/chat` - Create/access chat
- `GET /api/chat` - Get user's chats
- `POST /api/message` - Send message
- `GET /api/message/:chatId` - Get chat messages

## Socket.io Events

- `setup` - User authentication and room setup
- `join chat` - Join a chat room
- `new message` - Send a message
- `message received` - Receive a message
- `typing` / `stop typing` - Typing indicators

## Project Structure

```
├── backend/
│   ├── controllers/     # Route controllers
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── middleware/      # Auth and error handling
│   └── server.js        # Server entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── Context/      # React context
│   │   └── Pages/       # Page components
│   └── public/
└── README.md
```

## Known Issues & Fixes

- Express 5 requires `/*path` instead of `*` for wildcard routes
- Socket.io client must connect to correct port (backend: 3000, frontend dev: 3001)
- Messages are deduplicated to prevent showing thrice on receiver

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

ISC
