'use client';
import { User, Message } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Info, Lock, Paperclip, Phone, Send, Video } from 'lucide-react';
import { MessageList } from './message-list';
import { MessageInput } from './message-input';

interface ChatViewProps {
  selectedUser: User | null;
  messages: Message[];
  onSendMessage: (text: string) => void;
}

export function ChatView({
  selectedUser,
  messages,
  onSendMessage,
}: ChatViewProps) {
  if (!selectedUser) {
    return (
      <div className="flex-1 flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Welcome to ChattyPal</h2>
          <p className="text-muted-foreground">
            Select a contact to start chatting.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-3 border-b">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="h-10 w-10">
              <AvatarImage src={selectedUser.avatar} alt={selectedUser.name} />
              <AvatarFallback>{selectedUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            {selectedUser.online && (
              <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-background" />
            )}
          </div>
          <div>
            <div className="font-semibold">{selectedUser.name}</div>
            <div className="text-xs text-muted-foreground">
              {selectedUser.online ? 'Online' : 'Offline'}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
                <Phone className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
                <Video className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
                <Info className="h-5 w-5" />
            </Button>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        <div className="text-center text-xs text-muted-foreground mb-4 flex items-center justify-center gap-2">
            <Lock className="h-3 w-3" />
            Messages are end-to-end encrypted.
        </div>
        <MessageList messages={messages} />
      </div>

      <div className="p-3 border-t bg-background">
        <MessageInput onSend={onSendMessage} />
      </div>
    </div>
  );
}
