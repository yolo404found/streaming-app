// Configuration for Live Agora Streaming App
// Update these values with your actual credentials

export const API_URL = "https://api.example.com"; // Replace with your backend API URL
export const AGORA_APP_ID = "YOUR_AGORA_APP_ID"; // Replace with your Agora APP_ID from console.agora.io

// For testing without backend, you can use these mock values:
// export const API_URL = "http://localhost:3000"; // Local development
// export const AGORA_APP_ID = "test_app_id"; // Test mode (will show error but won't crash)

// Note: For production, ensure your backend implements these endpoints:
// - POST /auth/login - User authentication
// - GET /streams?status=live - List live streams  
// - POST /streams - Create new stream
// - POST /agora/token - Generate Agora channel tokens
// - GET /streams/{id}/chat - Get chat history
// - Socket.IO server for real-time chat
