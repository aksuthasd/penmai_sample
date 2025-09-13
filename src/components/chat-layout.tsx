'use client';
import { useState, useEffect } from 'react';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarTrigger,
  SidebarProvider,
  SidebarInset,
} from '@/components/ui/sidebar';
import {
  PanelLeft,
  Search,
  Settings,
} from 'lucide-react';
import { UserNav } from './user-nav';
import { Separator } from './ui/separator';
import { Input } from './ui/input';
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from './ui/tooltip';
import { Button } from './ui/button';
import { ContactList } from './contact-list';
import { ChatView } from './chat-view';
import {
  User,
  Message,
  users as allUsers,
  messages as allMessages,
  loggedInUser,
} from '@/lib/data';

interface ChatLayoutProps {
  defaultLayout: number[] | undefined;
  defaultCollapsed?: boolean;
  navCollapsedSize: number;
}

export function ChatLayout({
  defaultLayout = [320, 1080],
  defaultCollapsed = false,
  navCollapsedSize,
}: ChatLayoutProps) {
  const [selectedUser, setSelectedUser] = useState<User | null>(allUsers[0]);
  const [messages, setMessages] = useState<Message[]>(
    allMessages.filter(
      (msg) =>
        (msg.from.id === selectedUser?.id && msg.to.id === loggedInUser.id) ||
        (msg.to.id === selectedUser?.id && msg.from.id === loggedInUser.id)
    )
  );
  
  const [isClient, setIsClient] = useState(false)
 
  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (selectedUser) {
      setMessages(
        allMessages.filter(
          (msg) =>
            (msg.from.id === selectedUser.id && msg.to.id === loggedInUser.id) ||
            (msg.to.id === selectedUser.id && msg.from.id === loggedInUser.id)
        )
      );
    }
  }, [selectedUser]);

  const handleSendMessage = (text: string) => {
    if (selectedUser) {
      const newMessage: Message = {
        id: `msg-${Date.now()}`,
        from: loggedInUser,
        to: selectedUser,
        text,
        timestamp: new Date(),
      };
      allMessages.push(newMessage);
      setMessages((prev) => [...prev, newMessage]);
    }
  };

  if (!isClient) {
    return null;
  }

  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar side="left" collapsible="icon" className="p-0">
        <SidebarHeader className="h-16 flex items-center justify-between p-2">
          <div className="flex items-center gap-2">
            <UserNav user={loggedInUser} />
            <span className="font-semibold text-lg group-data-[collapsible=icon]:hidden">
              ChattyPal
            </span>
          </div>
          <div className="group-data-[collapsible=icon]:hidden flex items-center gap-1">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Settings className="h-5 w-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Settings</TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <SidebarTrigger className="hidden md:flex" />
          </div>
        </SidebarHeader>
        <Separator />
        <SidebarContent className="p-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search" className="pl-8" />
          </div>
          <ContactList
            users={allUsers}
            selectedUser={selectedUser}
            onSelectUser={setSelectedUser}
          />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="flex flex-col h-full">
          <ChatView
            selectedUser={selectedUser}
            messages={messages}
            onSendMessage={handleSendMessage}
          />
        </div>
      </SidebarInset>
      <div className="md:hidden fixed bottom-4 right-4 z-50">
          <SidebarTrigger>
              <PanelLeft />
          </SidebarTrigger>
      </div>
    </SidebarProvider>
  );
}
