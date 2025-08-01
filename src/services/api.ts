import { 
  User, 
  Article, 
  Comment, 
  Follow, 
  Notification, 
  UserEngagement, 
  ApiResponse, 
  PaginatedResponse,
  CommentForm 
} from '@/types';
import { 
  mockUsers, 
  mockComments, 
  mockFollows, 
  mockNotifications, 
  mockEngagements,
  getUserById,
  isFollowing,
  getUserEngagements
} from './mockData';

// Simulate network delay
const delay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

// User API
export const userApi = {
  // Get current user (simulate authentication)
  getCurrentUser: async (): Promise<ApiResponse<User | null>> => {
    await delay();
    // For demo purposes, return the first doctor
    const currentUser = mockUsers.find(user => user.role === 'doctor');
    return {
      success: true,
      data: currentUser || null
    };
  },

  // Get user by ID
  getUserById: async (id: string): Promise<ApiResponse<User | null>> => {
    await delay(200);
    const user = getUserById(id);
    return {
      success: true,
      data: user || null
    };
  },

  // Update user profile
  updateProfile: async (userId: string, updates: Partial<User>): Promise<ApiResponse<User>> => {
    await delay();
    const userIndex = mockUsers.findIndex(user => user.id === userId);
    if (userIndex === -1) {
      return { success: false, data: {} as User, message: 'User not found' };
    }
    
    mockUsers[userIndex] = { ...mockUsers[userIndex], ...updates, updatedAt: new Date() };
    return {
      success: true,
      data: mockUsers[userIndex]
    };
  }
};

// Comment API
export const commentApi = {
  // Get comments for an article
  getCommentsByArticle: async (articleId: string): Promise<ApiResponse<Comment[]>> => {
    await delay(300);
    const comments = mockComments.filter(comment => comment.articleId === articleId);
    
    // Organize comments with replies
    const topLevelComments = comments.filter(comment => !comment.parentId);
    const organizedComments = topLevelComments.map(comment => ({
      ...comment,
      replies: comments.filter(reply => reply.parentId === comment.id)
    }));

    return {
      success: true,
      data: organizedComments
    };
  },

  // Add new comment
  addComment: async (articleId: string, commentForm: CommentForm, authorId: string): Promise<ApiResponse<Comment>> => {
    await delay();
    const author = getUserById(authorId);
    if (!author) {
      return { success: false, data: {} as Comment, message: 'Author not found' };
    }

    const newComment: Comment = {
      id: String(mockComments.length + 1),
      articleId,
      author,
      content: commentForm.content,
      parentId: commentForm.parentId,
      likes: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      isEdited: false
    };

    mockComments.push(newComment);
    return {
      success: true,
      data: newComment
    };
  },

  // Like/unlike comment
  toggleCommentLike: async (commentId: string, userId: string): Promise<ApiResponse<{ liked: boolean; likes: number }>> => {
    await delay(200);
    const comment = mockComments.find(c => c.id === commentId);
    if (!comment) {
      return { success: false, data: { liked: false, likes: 0 }, message: 'Comment not found' };
    }

    // For simplicity, just toggle the like count
    // In a real app, you'd track individual user likes
    const liked = Math.random() > 0.5; // Simulate current like status
    comment.likes += liked ? -1 : 1;

    return {
      success: true,
      data: { liked: !liked, likes: comment.likes }
    };
  }
};

// Follow API
export const followApi = {
  // Get user's following list
  getFollowing: async (userId: string): Promise<ApiResponse<Follow[]>> => {
    await delay();
    const following = mockFollows.filter(follow => follow.followerId === userId);
    return {
      success: true,
      data: following
    };
  },

  // Follow user or category
  follow: async (followerId: string, followingId: string, type: 'user' | 'category' = 'user'): Promise<ApiResponse<Follow>> => {
    await delay();
    
    // Check if already following
    const existingFollow = mockFollows.find(follow => 
      follow.followerId === followerId && 
      follow.followingId === followingId &&
      follow.followingType === type
    );

    if (existingFollow) {
      return { success: false, data: {} as Follow, message: 'Already following' };
    }

    const newFollow: Follow = {
      id: String(mockFollows.length + 1),
      followerId,
      followingId,
      followingType: type,
      createdAt: new Date()
    };

    mockFollows.push(newFollow);
    return {
      success: true,
      data: newFollow
    };
  },

  // Unfollow user or category
  unfollow: async (followerId: string, followingId: string, type: 'user' | 'category' = 'user'): Promise<ApiResponse<boolean>> => {
    await delay();
    
    const followIndex = mockFollows.findIndex(follow => 
      follow.followerId === followerId && 
      follow.followingId === followingId &&
      follow.followingType === type
    );

    if (followIndex === -1) {
      return { success: false, data: false, message: 'Not following' };
    }

    mockFollows.splice(followIndex, 1);
    return {
      success: true,
      data: true
    };
  },

  // Check if following
  checkFollowing: async (followerId: string, followingId: string, type: 'user' | 'category' = 'user'): Promise<ApiResponse<boolean>> => {
    await delay(100);
    const following = isFollowing(followerId, followingId, type);
    return {
      success: true,
      data: following
    };
  }
};

// Engagement API
export const engagementApi = {
  // Get user's engagements for an article
  getUserEngagements: async (userId: string, articleId: string): Promise<ApiResponse<UserEngagement[]>> => {
    await delay(200);
    const engagements = getUserEngagements(userId, articleId);
    return {
      success: true,
      data: engagements
    };
  },

  // Toggle engagement (like, helpful, support)
  toggleEngagement: async (
    userId: string, 
    articleId: string, 
    type: 'like' | 'helpful' | 'support'
  ): Promise<ApiResponse<{ engaged: boolean; count: number }>> => {
    await delay(200);
    
    const existingEngagement = mockEngagements.find(engagement => 
      engagement.userId === userId && 
      engagement.articleId === articleId &&
      engagement.type === type
    );

    if (existingEngagement) {
      // Remove engagement
      const index = mockEngagements.indexOf(existingEngagement);
      mockEngagements.splice(index, 1);
      
      const count = mockEngagements.filter(e => e.articleId === articleId && e.type === type).length;
      return {
        success: true,
        data: { engaged: false, count }
      };
    } else {
      // Add engagement
      const newEngagement: UserEngagement = {
        id: String(mockEngagements.length + 1),
        userId,
        articleId,
        type,
        createdAt: new Date()
      };
      
      mockEngagements.push(newEngagement);
      const count = mockEngagements.filter(e => e.articleId === articleId && e.type === type).length;
      
      return {
        success: true,
        data: { engaged: true, count }
      };
    }
  },

  // Get engagement counts for an article
  getEngagementCounts: async (articleId: string): Promise<ApiResponse<{ likes: number; helpful: number; support: number }>> => {
    await delay(100);
    
    const likes = mockEngagements.filter(e => e.articleId === articleId && e.type === 'like').length;
    const helpful = mockEngagements.filter(e => e.articleId === articleId && e.type === 'helpful').length;
    const support = mockEngagements.filter(e => e.articleId === articleId && e.type === 'support').length;

    return {
      success: true,
      data: { likes, helpful, support }
    };
  }
};

// Notification API
export const notificationApi = {
  // Get user's notifications
  getNotifications: async (userId: string): Promise<ApiResponse<PaginatedResponse<Notification>>> => {
    await delay();
    const userNotifications = mockNotifications.filter(notification => notification.userId === userId);
    
    return {
      success: true,
      data: {
        items: userNotifications,
        total: userNotifications.length,
        page: 1,
        limit: 20,
        hasNext: false,
        hasPrev: false
      }
    };
  },

  // Mark notification as read
  markAsRead: async (notificationId: string): Promise<ApiResponse<boolean>> => {
    await delay(100);
    const notification = mockNotifications.find(n => n.id === notificationId);
    if (notification) {
      notification.isRead = true;
      return { success: true, data: true };
    }
    return { success: false, data: false, message: 'Notification not found' };
  },

  // Mark all notifications as read
  markAllAsRead: async (userId: string): Promise<ApiResponse<boolean>> => {
    await delay(200);
    mockNotifications
      .filter(n => n.userId === userId)
      .forEach(n => n.isRead = true);
    
    return { success: true, data: true };
  },

  // Get unread count
  getUnreadCount: async (userId: string): Promise<ApiResponse<number>> => {
    await delay(100);
    const unreadCount = mockNotifications.filter(n => n.userId === userId && !n.isRead).length;
    return { success: true, data: unreadCount };
  }
};