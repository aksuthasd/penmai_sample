'use client';
import { cn } from '@/lib/utils';
import { User, messages } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface ContactListProps {
  users: User[];
  selectedUser: User | null;
  onSelectUser: (user: User) => void;
}

export function ContactList({
  users,
  selectedUser,
  onSelectUser,
}: ContactListProps) {
  return (
    <div className="space-y-1 mt-4">
      {users.map((user) => {
        const lastMessage = messages
          .filter(
            (msg) => msg.from.id === user.id || msg.to.id === user.id
          )
          .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())[0];

        return (
          <button
            key={user.id}
            onClick={() => onSelectUser(user)}
            className={cn(
              'flex items-center gap-3 p-2 rounded-lg w-full text-left transition-colors group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-2',
              selectedUser?.id === user.id
                ? 'bg-accent text-accent-foreground'
                : 'hover:bg-muted'
            )}
          >
            <div className="relative">
              <Avatar className="h-10 w-10">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              {user.online && (
                <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-background" />
              )}
            </div>
            <div className="flex-1 truncate group-data-[collapsible=icon]:hidden">
              <div className="font-semibold">{user.name}</div>
              <div className="text-xs text-muted-foreground truncate">
                {lastMessage ? lastMessage.text : 'No messages yet'}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
