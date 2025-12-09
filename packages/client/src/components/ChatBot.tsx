import { ArrowUpIcon } from '@heroicons/react/16/solid';
import { Button } from './ui/button';

const ChatBot = () => {
   return (
      <div className="flex flex-col gap-4 items-end border-2 p-4 rounded-3xl">
         <textarea
            className="w-full outline-0 resize-none"
            placeholder="Ask anything ..."
            maxLength={1000}
         />
         <Button className="rounded-full w-9 h-9">
            <ArrowUpIcon />
         </Button>
      </div>
   );
};

export default ChatBot;
