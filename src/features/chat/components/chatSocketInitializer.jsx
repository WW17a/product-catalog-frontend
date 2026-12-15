import { useChatSocket } from "../hooks/useChat";

function ChatSocketInitializer() {
  useChatSocket();
  return null;
}

export default ChatSocketInitializer;
