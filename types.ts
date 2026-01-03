
export interface User {
  id: string;
  name: string;
  handle?: string;
  bio?: string;
  email: string;
  major: string;
  year: number;
  avatar: string;
  courses: string[];
  skills: string[];
  joinedDate?: number;
  followers: string[]; // User IDs
  following: string[]; // User IDs
}

export interface Story {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string; // base64
  type: 'image' | 'video';
  timestamp: number;
  likes: string[]; // User IDs who liked the story
  replies: Interaction[]; // Replies sent to story
  views: string[]; // User IDs who viewed
}

export interface Pulse {
  id: string;
  authorId: string;
  authorName: string;
  authorHandle?: string;
  content: string | null;
  contentType?: 'image' | 'video';
  caption: string;
  timestamp: number;
  likes: string[]; // User IDs who liked
  comments: Interaction[];
  music?: string;
  views: string[]; // User IDs who viewed (unique views)
}

export interface Interaction {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  text: string;
  timestamp: number;
}

export interface Deadline {
  id: string;
  course: string;
  title: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
}

export interface ForumPost {
  id: string;
  authorId: string;
  authorName: string;
  courseId: string;
  title: string;
  content: string;
  timestamp: number;
  likes: number;
  comments: Interaction[];
}

export interface Event {
  id: string;
  title: string;
  type: string;
  date: string;
  location: string;
  description: string;
  attendees: number;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: number;
  isMe?: boolean;
  attachment?: {
    type: 'image' | 'file';
    data: string;
    name?: string;
  };
}

// Added TextbookListing to fix error in components/SocialModule.tsx
export interface TextbookListing {
  id: string;
  title: string;
  price: number;
  condition: string;
  sellerName: string;
}

// Added Circle to fix error in components/CampusCircles.tsx
export interface Circle {
  id: string;
  name: string;
  members: number;
  type: 'Public' | 'Private';
  description?: string;
}

export type ViewType = 'pulse' | 'discover' | 'academy' | 'reels' | 'messages' | 'profile';
