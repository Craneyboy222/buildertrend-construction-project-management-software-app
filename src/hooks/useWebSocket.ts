import { useEffect, useState } from 'react';

export const useWebSocket = (url: string) => {
  const [message, setMessage] = useState<string | null>(null);
  const [socket, setSocket] = useState<WebSocket | null>(null);

  useEffect(() => {
    const ws = new WebSocket(url);
    setSocket(ws);

    ws.onmessage = (event) => {
      setMessage(event.data);
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    return () => {
      ws.close();
    };
  }, [url]);

  const sendMessage = (msg: string) => {
    if (socket) {
      socket.send(msg);
    }
  };

  return { message, sendMessage };
};