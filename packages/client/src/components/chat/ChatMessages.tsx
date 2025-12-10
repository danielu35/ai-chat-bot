import { useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import TypingIndicator from './TypingIndicator';

interface ChatMessagesProps {
   messages: Message[];
   isBotTyping: boolean;
}

export type Message = {
   role: 'user' | 'bot';
   content: string;
};

const ChatMessages = ({ messages, isBotTyping }: ChatMessagesProps) => {
   const lastMessageRef = useRef<HTMLDivElement | null>(null);

   useEffect(() => {
      lastMessageRef.current?.scrollIntoView({ behavior: 'smooth' });
   }, [messages]);

   const onCopy = (e: React.ClipboardEvent) => {
      const selection = window.getSelection()?.toString().trim();
      if (selection) {
         e.preventDefault();
         e.clipboardData.setData('text/plain', selection);
      }
   };
   return (
      <div className="flex flex-col flex-1 ">
         {messages.map((msg, index) => (
            <div
               key={index}
               onCopy={onCopy}
               ref={index === messages.length - 1 ? lastMessageRef : null}
               className={`px-3 p-1 rounded-3xl mb-4 ${msg.role === 'user' ? 'bg-blue-500 text-white self-end max-w-3/4' : 'bg-gray-300 text-black self-start px-6 py-2 max-w-3/4'}`}
            >
               <ReactMarkdown>{msg.content}</ReactMarkdown>
            </div>
         ))}
         {isBotTyping && <TypingIndicator />}
      </div>
   );
};

export default ChatMessages;
