import React, { useState } from 'react';
import { ChatList } from '../components/chat/ChatList';
import { ChatWindow } from '../components/chat/ChatWindow';
import { Card } from '../components/ui/Card';
import { cn } from '../lib/utils';
export function ChatPage() {
  const [activeChatId, setActiveChatId] = useState('1');
  const [mobileShowChat, setMobileShowChat] = useState(false);
  const chats = [
  {
    id: '1',
    name: 'Design Group',
    avatar: 'https://i.pravatar.cc/150?u=group',
    lastMessage: 'Can we meet tomorrow?',
    time: '10:30 AM',
    unread: 2,
    status: 'none' as const
  },
  {
    id: '2',
    name: 'Prof. Sarah Wilson',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    lastMessage: 'Great work on the assignment!',
    time: 'Yesterday',
    unread: 0,
    status: 'online' as const
  },
  {
    id: '3',
    name: 'John Smith',
    avatar: 'https://i.pravatar.cc/150?u=john',
    lastMessage: 'Did you get the notes?',
    time: 'Yesterday',
    unread: 0,
    status: 'offline' as const
  },
  {
    id: '4',
    name: 'Emily Davis',
    avatar: 'https://i.pravatar.cc/150?u=emily',
    lastMessage: 'Thanks!',
    time: 'Mon',
    unread: 0,
    status: 'busy' as const
  },
  {
    id: '5',
    name: 'Campus Support',
    avatar: 'https://i.pravatar.cc/150?u=support',
    lastMessage: 'Your ticket has been resolved.',
    time: 'Mon',
    unread: 0,
    status: 'online' as const
  }];

  const messages = [
  {
    id: '1',
    text: 'Hey everyone! Are we still on for the project meeting tomorrow?',
    timestamp: '10:25 AM',
    isOwn: false,
    senderName: 'Mike'
  },
  {
    id: '2',
    text: 'Yes, 2 PM at the library right?',
    timestamp: '10:28 AM',
    isOwn: true
  },
  {
    id: '3',
    text: 'Works for me!',
    timestamp: '10:29 AM',
    isOwn: false,
    senderName: 'Sarah'
  },
  {
    id: '4',
    text: 'Can we meet tomorrow?',
    timestamp: '10:30 AM',
    isOwn: false,
    senderName: 'Mike',
    reactions: ['👍']
  }];

  const handleChatSelect = (id: string) => {
    setActiveChatId(id);
    setMobileShowChat(true);
  };
  const activeChat = chats.find((c) => c.id === activeChatId) || chats[0];
  return (
    <div className="h-[calc(100vh-140px)] flex gap-6">
      {/* Chat List - Hidden on mobile when chat is open */}
      <Card
        className={cn(
          'w-full md:w-80 lg:w-96 flex-shrink-0 flex flex-col overflow-hidden border-none shadow-lg shadow-slate-200/50',
          mobileShowChat ? 'hidden md:flex' : 'flex'
        )}>

        <div className="p-4 border-b border-slate-100">
          <h2 className="font-bold text-lg text-slate-800">Messages</h2>
        </div>
        <ChatList
          chats={chats}
          activeChatId={activeChatId}
          onSelectChat={handleChatSelect} />

      </Card>

      {/* Chat Window - Hidden on mobile when list is shown */}
      <Card
        className={cn(
          'flex-1 overflow-hidden border-none shadow-lg shadow-slate-200/50 flex flex-col',
          !mobileShowChat ? 'hidden md:flex' : 'flex'
        )}>

        <ChatWindow
          chatId={activeChatId}
          recipient={{
            name: activeChat.name,
            avatar: activeChat.avatar,
            status: activeChat.status
          }}
          messages={messages}
          onSendMessage={(text) => console.log(text)} />

      </Card>
    </div>);

}