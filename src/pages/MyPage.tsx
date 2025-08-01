import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Bell, Users, BookOpen, User, Settings, Heart, MessageCircle, ThumbsUp, UserMinus } from "lucide-react";
import Header from "@/components/Header";
import { userApi, followApi, notificationApi } from "@/services/api";
import { User as UserType, Notification, Follow } from "@/types";
import { mockUsers } from "@/services/mockData";

const MyPage = () => {
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [follows, setFollows] = useState<Follow[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUserData = async () => {
      setLoading(true);
      try {
        const userResponse = await userApi.getCurrentUser();
        if (userResponse.success && userResponse.data) {
          setCurrentUser(userResponse.data);
          
          // Load notifications
          const notificationsResponse = await notificationApi.getNotifications(userResponse.data.id);
          if (notificationsResponse.success) {
            setNotifications(notificationsResponse.data.items);
          }
          
          // Load follows
          const followsResponse = await followApi.getFollowing(userResponse.data.id);
          if (followsResponse.success) {
            setFollows(followsResponse.data);
          }
          
          // Get unread count
          const unreadResponse = await notificationApi.getUnreadCount(userResponse.data.id);
          if (unreadResponse.success) {
            setUnreadCount(unreadResponse.data);
          }
        }
      } catch (error) {
        console.error('Error loading user data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, []);

  const handleMarkAsRead = async (notificationId: string) => {
    try {
      const response = await notificationApi.markAsRead(notificationId);
      if (response.success) {
        setNotifications(prev => 
          prev.map(n => n.id === notificationId ? { ...n, isRead: true } : n)
        );
        setUnreadCount(prev => Math.max(0, prev - 1));
      }
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const handleMarkAllAsRead = async () => {
    if (!currentUser) return;
    
    try {
      const response = await notificationApi.markAllAsRead(currentUser.id);
      if (response.success) {
        setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
        setUnreadCount(0);
      }
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
    }
  };

  const handleUnfollow = async (followId: string, followingId: string, type: 'user' | 'category') => {
    if (!currentUser) return;
    
    try {
      const response = await followApi.unfollow(currentUser.id, followingId, type);
      if (response.success) {
        setFollows(prev => prev.filter(f => f.id !== followId));
      }
    } catch (error) {
      console.error('Error unfollowing:', error);
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <Heart className="h-4 w-4 text-red-500" />;
      case 'new_comment':
      case 'comment_reply':
        return <MessageCircle className="h-4 w-4 text-blue-500" />;
      case 'follow':
        return <Users className="h-4 w-4 text-green-500" />;
      case 'new_article':
        return <BookOpen className="h-4 w-4 text-purple-500" />;
      default:
        return <Bell className="h-4 w-4 text-gray-500" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            <div className="animate-pulse">
              <div className="h-8 w-48 bg-muted rounded mb-6" />
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <div className="h-96 bg-muted rounded" />
                </div>
                <div>
                  <div className="h-64 bg-muted rounded" />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto text-center">
            <Card>
              <CardContent className="pt-6">
                <User className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h1 className="text-2xl font-bold mb-4">ログインが必要です</h1>
                <p className="text-muted-foreground mb-6">
                  マイページをご利用いただくには、ログインが必要です。
                </p>
                <Button className="hover:bg-primary/90">ログイン</Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    );
  }

  const userFollows = follows.filter(f => f.followingType === 'user');
  const categoryFollows = follows.filter(f => f.followingType === 'category');

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                <AvatarFallback>
                  <User className="h-8 w-8" />
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold">{currentUser.name}</h1>
                <div className="flex items-center gap-2 mt-1">
                  {currentUser.isVerified && (
                    <Badge variant="secondary">認定</Badge>
                  )}
                  <Badge variant="outline">
                    {currentUser.role === 'doctor' ? '医師' : 
                     currentUser.role === 'nurse' ? '看護師' : 
                     currentUser.role === 'admin' ? '管理者' : 'メンバー'}
                  </Badge>
                  {currentUser.specialty && (
                    <span className="text-sm text-muted-foreground">
                      {currentUser.specialty}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <Button variant="outline" className="">
              <Settings className="h-4 w-4 mr-2" />
              設定
            </Button>
          </div>

          <Tabs defaultValue="notifications" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="notifications">
                <Bell className="h-4 w-4 mr-2" />
                通知 {unreadCount > 0 && (
                  <Badge variant="destructive" className="ml-2 text-xs">
                    {unreadCount}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="following">
                <Users className="h-4 w-4 mr-2" />
                フォロー中 ({follows.length})
              </TabsTrigger>
              <TabsTrigger value="profile">
                <User className="h-4 w-4 mr-2" />
                プロフィール
              </TabsTrigger>
            </TabsList>

            <TabsContent value="notifications">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>通知</CardTitle>
                    {unreadCount > 0 && (
                      <Button variant="outline" size="sm" onClick={handleMarkAllAsRead} className="hover:bg-transparent">
                        すべて既読にする
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {notifications.length === 0 ? (
                      <div className="text-center py-8">
                        <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">通知はありません</p>
                      </div>
                    ) : (
                      notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`flex items-start gap-3 p-4 rounded-lg border ${
                            notification.isRead 
                              ? 'bg-background' 
                              : 'bg-blue-50 border-blue-200 dark:bg-blue-950/20 dark:border-blue-800'
                          }`}
                        >
                          <div className="flex-shrink-0 mt-1">
                            {getNotificationIcon(notification.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h4 className="font-medium text-sm">{notification.title}</h4>
                              <span className="text-xs text-muted-foreground">
                                {new Date(notification.createdAt).toLocaleDateString('ja-JP', {
                                  month: 'short',
                                  day: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                              {notification.message}
                            </p>
                            {!notification.isRead && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleMarkAsRead(notification.id)}
                                className="mt-2 text-xs hover:bg-transparent"
                              >
                                既読にする
                              </Button>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="following">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Following users */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      フォロー中のユーザー ({userFollows.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {userFollows.length === 0 ? (
                        <p className="text-muted-foreground text-center py-4">
                          フォロー中のユーザーはいません
                        </p>
                      ) : (
                        userFollows.map((follow) => {
                          const user = mockUsers.find(u => u.id === follow.followingId);
                          if (!user) return null;
                          
                          return (
                            <div key={follow.id} className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center gap-3">
                                <Avatar className="h-10 w-10">
                                  <AvatarImage src={user.avatar} alt={user.name} />
                                  <AvatarFallback>
                                    <User className="h-5 w-5" />
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="font-medium text-sm">{user.name}</span>
                                    {user.isVerified && (
                                      <Badge variant="secondary" className="text-xs">認定</Badge>
                                    )}
                                  </div>
                                  <p className="text-xs text-muted-foreground">
                                    {user.specialty}
                                  </p>
                                </div>
                              </div>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleUnfollow(follow.id, follow.followingId, 'user')}
                                className="hover:bg-transparent"
                              >
                                <UserMinus className="h-4 w-4 mr-1" />
                                フォロー解除
                              </Button>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Following categories */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5" />
                      フォロー中のカテゴリ ({categoryFollows.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {categoryFollows.length === 0 ? (
                        <p className="text-muted-foreground text-center py-4">
                          フォロー中のカテゴリはありません
                        </p>
                      ) : (
                        categoryFollows.map((follow) => (
                          <div key={follow.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                                <BookOpen className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <span className="font-medium text-sm">{follow.followingId}</span>
                                <p className="text-xs text-muted-foreground">
                                  フォロー開始: {new Date(follow.createdAt).toLocaleDateString('ja-JP')}
                                </p>
                              </div>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleUnfollow(follow.id, follow.followingId, 'category')}
                              className="hover:bg-transparent"
                            >
                              <UserMinus className="h-4 w-4 mr-1" />
                              フォロー解除
                            </Button>
                          </div>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="profile">
              <Card>
                <CardHeader>
                  <CardTitle>プロフィール設定</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-sm font-medium mb-2 block">
                          表示名
                        </label>
                        <p className="text-sm text-muted-foreground">
                          {currentUser.name}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">
                          メールアドレス
                        </label>
                        <p className="text-sm text-muted-foreground">
                          {currentUser.email}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">
                          専門分野
                        </label>
                        <p className="text-sm text-muted-foreground">
                          {currentUser.specialty || '未設定'}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">
                          役職
                        </label>
                        <p className="text-sm text-muted-foreground">
                          {currentUser.role === 'doctor' ? '医師' : 
                           currentUser.role === 'nurse' ? '看護師' : 
                           currentUser.role === 'admin' ? '管理者' : 'メンバー'}
                        </p>
                      </div>
                    </div>
                    
                    {currentUser.bio && (
                      <div>
                        <label className="text-sm font-medium mb-2 block">
                          自己紹介
                        </label>
                        <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                          {currentUser.bio}
                        </p>
                      </div>
                    )}
                    
                    <div className="pt-4 border-t">
                      <Button className="hover:bg-primary/90">プロフィール編集</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default MyPage;