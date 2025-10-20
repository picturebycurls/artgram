
export interface User {
  id: string;
  name: string;
  profileImage?: string;
  bio?: string;
  createdAt: Date;
}

export interface Sketch {
  id: string;
  userId: string;
  user: User;
  imageUri: string;
  title: string;
  description?: string;
  tags: string[];
  category: 'sketch' | 'painting' | 'digital' | 'mixed';
  likes: number;
  isLiked: boolean;
  createdAt: Date;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: Date;
  read: boolean;
}

export interface Conversation {
  id: string;
  participants: User[];
  lastMessage: Message;
  unreadCount: number;
  updatedAt: Date;
}

export type TabParamList = {
  feed: undefined;
  upload: undefined;
  profile: undefined;
  messages: undefined;
};
