// User types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'doctor' | 'nurse' | 'admin' | 'member';
  specialty?: string;
  certification?: string;
  bio?: string;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Article types
export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: User;
  category: string;
  tags: string[];
  imageUrl?: string;
  readTime: string;
  publishedAt: Date;
  updatedAt: Date;
  
  // Engagement metrics
  likes: number;
  helpful: number;
  support: number;
  views: number;
  commentsCount: number;
}

// Comment types
export interface Comment {
  id: string;
  articleId: string;
  author: User;
  content: string;
  parentId?: string; // For nested comments
  replies?: Comment[];
  likes: number;
  createdAt: Date;
  updatedAt: Date;
  isEdited: boolean;
}

// Follow types
export interface Follow {
  id: string;
  followerId: string;
  followingId: string;
  followingType: 'user' | 'category';
  createdAt: Date;
}

// Notification types
export interface Notification {
  id: string;
  userId: string;
  type: 'new_article' | 'new_comment' | 'comment_reply' | 'follow' | 'like';
  title: string;
  message: string;
  data?: any; // Additional data for the notification
  isRead: boolean;
  createdAt: Date;
}

// Engagement types
export interface UserEngagement {
  id: string;
  userId: string;
  articleId: string;
  type: 'like' | 'helpful' | 'support';
  createdAt: Date;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Form types
export interface CommentForm {
  content: string;
  parentId?: string;
}

export interface UserProfileForm {
  name: string;
  bio?: string;
  specialty?: string;
}

// Filter and search types
export interface ArticleFilters {
  category?: string;
  tags?: string[];
  author?: string;
  dateFrom?: Date;
  dateTo?: Date;
  sortBy?: 'publishedAt' | 'likes' | 'views' | 'commentsCount';
  sortOrder?: 'asc' | 'desc';
}

export interface SearchParams {
  query: string;
  filters?: ArticleFilters;
  page?: number;
  limit?: number;
}