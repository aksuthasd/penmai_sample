import { placeholderImages } from './placeholder-images.json';

export type User = {
  id: string;
  avatar: string;
  name: string;
  online: boolean;
};

export type Message = {
  id: string;
  from: User;
  to: User;
  text: string;
  timestamp: Date;
};

export const loggedInUser: User = {
  id: 'user-1',
  avatar: placeholderImages[0].imageUrl,
  name: 'You',
  online: true,
};

export const users: User[] = [
  { id: 'user-2', avatar: placeholderImages[1].imageUrl, name: 'Alice', online: true },
  { id: 'user-3', avatar: placeholderImages[2].imageUrl, name: 'Bob', online: false },
  { id: 'user-4', avatar: placeholderImages[3].imageUrl, name: 'Charlie', online: true },
  { id: 'user-5', avatar: placeholderImages[4].imageUrl, name: 'Diana', online: false },
  { id: 'user-6', avatar: placeholderImages[5].imageUrl, name: 'Eve', online: true },
  { id: 'user-7', avatar: placeholderImages[6].imageUrl, name: 'Frank', online: true },
];

export const messages: Message[] = [
  {
    id: 'msg-1',
    from: users[0],
    to: loggedInUser,
    text: "Hey! How's it going?",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
  },
  {
    id: 'msg-2',
    from: loggedInUser,
    to: users[0],
    text: "Pretty good, thanks for asking! Just working on this chat app. How about you?",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1.5),
  },
  {
    id: 'msg-3',
    from: users[0],
    to: loggedInUser,
    text: "That sounds cool! I'm just chilling. Any plans for the weekend?",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: 'msg-4',
    from: loggedInUser,
    to: users[0],
    text: "Not yet, maybe I'll finally finish that book I started.",
    timestamp: new Date(Date.now() - 1000 * 60 * 10),
  },
  {
    id: 'msg-5',
    from: users[1],
    to: loggedInUser,
    text: 'Can you send me the file we discussed?',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
  {
    id: 'msg-6',
    from: loggedInUser,
    to: users[1],
    text: 'Sure, sending it now.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 23.9),
  },
  {
    id: 'msg-7',
    from: users[2],
    to: loggedInUser,
    text: 'Meeting at 3 PM tomorrow.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
  },
  {
    id: 'msg-8',
    from: users[3],
    to: loggedInUser,
    text: "Happy Birthday!",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
  },
  {
    id: 'msg-9',
    from: loggedInUser,
    to: users[3],
    text: "Thank you!",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4.9),
  },
];
