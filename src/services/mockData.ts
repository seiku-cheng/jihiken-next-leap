import { User, Article, Comment, Follow, Notification, UserEngagement } from '@/types';

// Mock users
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@jihiken.jp',
    name: '自費研編集部',
    avatar: 'https://jihiken.jp/wp-content/uploads/2025/07/432c99a1370007afc67db2b0eb222a41.png',
    role: 'admin',
    specialty: '美容医療',
    bio: '自費診療の情報発信を行っています',
    isVerified: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2025-07-01')
  },
  {
    id: '2',
    email: 'femmedical@example.com',
    name: 'フェムメディカル協会',
    avatar: 'https://jihiken.jp/wp-content/uploads/2025/07/d92a507621c9d3be376a6833b7a64432.png',
    role: 'doctor',
    specialty: '女性医療',
    bio: '女性医療の専門家集団',
    isVerified: true,
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2025-07-01')
  },
  {
    id: '3',
    email: 'mefarma@example.com',
    name: 'Meファルマ',
    avatar: 'https://jihiken.jp/wp-content/uploads/2025/06/a4cd96bbb2d2ff118cf6b8d843b3d431.png',
    role: 'member',
    specialty: 'ジェネリック医薬品',
    bio: '医療現場を支援するジェネリック医薬品メーカー',
    isVerified: true,
    createdAt: new Date('2024-03-01'),
    updatedAt: new Date('2025-06-01')
  },
  {
    id: '4',
    email: 'doctor@example.com',
    name: '田中 美容医師',
    role: 'doctor',
    specialty: '美容皮膚科',
    bio: '15年の美容医療経験を持つ医師です',
    isVerified: true,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2025-07-01')
  },
  {
    id: '5',
    email: 'nurse@example.com',
    name: '佐藤 看護師',
    role: 'nurse',
    specialty: '美容看護',
    bio: '美容医療に特化した看護師です',
    isVerified: false,
    createdAt: new Date('2024-05-01'),
    updatedAt: new Date('2025-07-01')
  }
];

// Mock comments
export const mockComments: Comment[] = [
  {
    id: '1',
    articleId: '1',
    author: mockUsers[3],
    content: 'とても参考になる記事でした。美容医療の最新トレンドが分かりやすく説明されていて、実際の現場での活用方法も具体的で助かります。',
    likes: 12,
    createdAt: new Date('2025-07-30T10:00:00Z'),
    updatedAt: new Date('2025-07-30T10:00:00Z'),
    isEdited: false
  },
  {
    id: '2',
    articleId: '1',
    author: mockUsers[4],
    content: 'セミナーの内容が気になります。看護師の立場からも学べる内容はありますか？',
    likes: 5,
    createdAt: new Date('2025-07-30T11:30:00Z'),
    updatedAt: new Date('2025-07-30T11:30:00Z'),
    isEdited: false
  },
  {
    id: '3',
    articleId: '1',
    author: mockUsers[0],
    content: '看護師の方にも多くの学びがある内容となっております。特に自費診療における患者対応についても詳しく解説予定です。',
    parentId: '2',
    likes: 8,
    createdAt: new Date('2025-07-30T12:00:00Z'),
    updatedAt: new Date('2025-07-30T12:00:00Z'),
    isEdited: false
  },
  {
    id: '4',
    articleId: '2',
    author: mockUsers[3],
    content: 'フェムメディカル協会の取り組みは素晴らしいですね。女性医療の重要性がより多くの医療従事者に認識されることを願っています。',
    likes: 15,
    createdAt: new Date('2025-07-29T15:20:00Z'),
    updatedAt: new Date('2025-07-29T15:20:00Z'),
    isEdited: false
  },
  {
    id: '5',
    articleId: '3',
    author: mockUsers[4],
    content: 'EXPO2025、参加を検討しています。事前申込みは必要でしょうか？',
    likes: 3,
    createdAt: new Date('2025-07-28T09:45:00Z'),
    updatedAt: new Date('2025-07-28T09:45:00Z'),
    isEdited: false
  }
];

// Mock follows
export const mockFollows: Follow[] = [
  {
    id: '1',
    followerId: '4', // 田中医師が
    followingId: '1', // 自費研編集部をフォロー
    followingType: 'user',
    createdAt: new Date('2025-06-01')
  },
  {
    id: '2',
    followerId: '5', // 佐藤看護師が
    followingId: '2', // フェムメディカル協会をフォロー
    followingType: 'user',
    createdAt: new Date('2025-06-15')
  },
  {
    id: '3',
    followerId: '4', // 田中医師が
    followingId: 'イベント', // イベントカテゴリをフォロー
    followingType: 'category',
    createdAt: new Date('2025-07-01')
  }
];

// Mock notifications
export const mockNotifications: Notification[] = [
  {
    id: '1',
    userId: '4',
    type: 'new_article',
    title: '新着記事',
    message: 'フォロー中の「自費研編集部」が新しい記事を投稿しました',
    data: { articleId: '1', authorName: '自費研編集部' },
    isRead: false,
    createdAt: new Date('2025-07-30T08:00:00Z')
  },
  {
    id: '2',
    userId: '5',
    type: 'new_comment',
    title: 'コメントへの返信',
    message: 'あなたのコメントに返信がありました',
    data: { commentId: '3', articleTitle: 'セミナー記事' },
    isRead: false,
    createdAt: new Date('2025-07-30T12:05:00Z')
  },
  {
    id: '3',
    userId: '4',
    type: 'like',
    title: 'いいね',
    message: 'あなたのコメントにいいねがつきました',
    data: { commentId: '1' },
    isRead: true,
    createdAt: new Date('2025-07-29T16:30:00Z')
  }
];

// Mock user engagements
export const mockEngagements: UserEngagement[] = [
  {
    id: '1',
    userId: '4',
    articleId: '1',
    type: 'like',
    createdAt: new Date('2025-07-30T09:00:00Z')
  },
  {
    id: '2',
    userId: '4',
    articleId: '1',
    type: 'helpful',
    createdAt: new Date('2025-07-30T09:05:00Z')
  },
  {
    id: '3',
    userId: '5',
    articleId: '2',
    type: 'support',
    createdAt: new Date('2025-07-29T14:20:00Z')
  }
];

// Helper function to get user by id
export const getUserById = (id: string): User | undefined => {
  return mockUsers.find(user => user.id === id);
};

// Helper function to check if user is following another user/category
export const isFollowing = (followerId: string, followingId: string, type: 'user' | 'category' = 'user'): boolean => {
  return mockFollows.some(follow => 
    follow.followerId === followerId && 
    follow.followingId === followingId &&
    follow.followingType === type
  );
};

// Helper function to get user's engagements for an article
export const getUserEngagements = (userId: string, articleId: string): UserEngagement[] => {
  return mockEngagements.filter(engagement => 
    engagement.userId === userId && engagement.articleId === articleId
  );
};