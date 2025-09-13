'use client';
import { Message, loggedInUser } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { AnimatePresence, motion } from 'framer-motion';

interface MessageListProps {
  messages: Message[];
}

export function MessageList({ messages }: MessageListProps) {
  return (
    <div className="space-y-4">
      <AnimatePresence>
        {messages.map((message, index) => {
          const isSender = message.from.id === loggedInUser.id;
          return (
            <motion.div
              key={message.id}
              layout
              initial={{ opacity: 0, scale: 1, y: 50, x: 0 }}
              animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
              exit={{ opacity: 0, scale: 1, y: 1, x: 0 }}
              transition={{
                opacity: { duration: 0.1 },
                layout: {
                  type: "spring",
                  bounce: 0.3,
                  duration: messages.indexOf(message) * 0.05 + 0.2,
                },
              }}
              className={cn(
                'flex items-end gap-2',
                isSender ? 'justify-end' : 'justify-start'
              )}
            >
              {!isSender && (
                <Avatar className="h-8 w-8">
                  <AvatarImage src={message.from.avatar} alt={message.from.name} />
                  <AvatarFallback>{message.from.name.charAt(0)}</AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-xs md:max-w-md lg:max-w-lg rounded-lg px-4 py-2 text-sm shadow-md',
                  isSender
                    ? 'bg-primary text-primary-foreground rounded-br-none'
                    : 'bg-card rounded-bl-none'
                )}
              >
                {message.text}
              </div>
              {isSender && (
                <Avatar className="h-8 w-8">
                  <AvatarImage src={message.from.avatar} alt={message.from.name} />
                  <AvatarFallback>{message.from.name.charAt(0)}</AvatarFallback>
                </Avatar>
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
