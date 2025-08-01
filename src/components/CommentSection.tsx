import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Heart, MessageCircle, Reply, Send, User } from "lucide-react";
import { commentApi, userApi } from "@/services/api";
import { Comment, User as UserType, CommentForm } from "@/types";

interface CommentSectionProps {
  articleId: string;
  initialCommentsCount?: number;
}

interface CommentItemProps {
  comment: Comment;
  onReply: (parentId: string) => void;
  onLike: (commentId: string) => void;
  currentUser: UserType | null;
  depth?: number;
}

const CommentItem = ({ comment, onReply, onLike, currentUser, depth = 0 }: CommentItemProps) => {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(comment.likes);

  const handleLike = async () => {
    if (!currentUser) return;
    
    try {
      const response = await commentApi.toggleCommentLike(comment.id, currentUser.id);
      if (response.success) {
        setLiked(response.data.liked);
        setLikes(response.data.likes);
      }
    } catch (error) {
      console.error('Error liking comment:', error);
    }
  };

  const maxDepth = 3; // Maximum nesting level
  const shouldShowReplyButton = depth < maxDepth && currentUser;

  return (
    <div className={`${depth > 0 ? 'ml-8 border-l-2 border-muted pl-4' : ''}`}>
      <Card className="mb-4">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={comment.author.avatar} alt={comment.author.name} />
              <AvatarFallback>
                <User className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm">{comment.author.name}</span>
                {comment.author.isVerified && (
                  <Badge variant="secondary" className="text-xs">認定</Badge>
                )}
                {comment.author.role === 'doctor' && (
                  <Badge variant="outline" className="text-xs">医師</Badge>
                )}
                {comment.author.role === 'nurse' && (
                  <Badge variant="outline" className="text-xs">看護師</Badge>
                )}
              </div>
              <div className="text-xs text-muted-foreground">
                {comment.author.specialty && `${comment.author.specialty} • `}
                {new Date(comment.createdAt).toLocaleDateString('ja-JP', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
                {comment.isEdited && ' (編集済み)'}
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <p className="text-sm mb-3 whitespace-pre-wrap">{comment.content}</p>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              className={`text-xs px-2 hover:bg-transparent transition-colors ${liked ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'}`}
            >
              <Heart className={`h-3 w-3 mr-1 ${liked ? 'fill-current' : ''}`} />
              {likes > 0 && likes}
            </Button>
            {shouldShowReplyButton && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onReply(comment.id)}
                className="text-xs px-2 text-muted-foreground hover:text-primary hover:bg-transparent transition-colors"
              >
                <Reply className="h-3 w-3 mr-1" />
                返信
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
      
      {/* Render replies */}
      {comment.replies && comment.replies.length > 0 && (
        <div className="space-y-2">
          {comment.replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              onReply={onReply}
              onLike={onLike}
              currentUser={currentUser}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const CommentSection = ({ articleId, initialCommentsCount = 0 }: CommentSectionProps) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const [newComment, setNewComment] = useState('');
  const [replyToId, setReplyToId] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Load comments and current user
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [commentsResponse, userResponse] = await Promise.all([
          commentApi.getCommentsByArticle(articleId),
          userApi.getCurrentUser()
        ]);

        if (commentsResponse.success) {
          setComments(commentsResponse.data);
        }

        if (userResponse.success && userResponse.data) {
          setCurrentUser(userResponse.data);
        }
      } catch (error) {
        console.error('Error loading comments:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [articleId]);

  const handleSubmitComment = async () => {
    if (!currentUser || !newComment.trim()) return;

    setSubmitting(true);
    try {
      const commentForm: CommentForm = {
        content: newComment.trim()
      };

      const response = await commentApi.addComment(articleId, commentForm, currentUser.id);
      if (response.success) {
        // Add the new comment to the list
        setComments(prev => [response.data, ...prev]);
        setNewComment('');
      }
    } catch (error) {
      console.error('Error submitting comment:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitReply = async () => {
    if (!currentUser || !replyContent.trim() || !replyToId) return;

    setSubmitting(true);
    try {
      const commentForm: CommentForm = {
        content: replyContent.trim(),
        parentId: replyToId
      };

      const response = await commentApi.addComment(articleId, commentForm, currentUser.id);
      if (response.success) {
        // Refresh comments to get the updated structure with replies
        const updatedCommentsResponse = await commentApi.getCommentsByArticle(articleId);
        if (updatedCommentsResponse.success) {
          setComments(updatedCommentsResponse.data);
        }
        setReplyContent('');
        setReplyToId(null);
      }
    } catch (error) {
      console.error('Error submitting reply:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReply = (parentId: string) => {
    setReplyToId(replyToId === parentId ? null : parentId);
    setReplyContent('');
  };

  const handleLike = (commentId: string) => {
    // Like functionality is handled within CommentItem
    console.log('Like comment:', commentId);
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">コメント ({initialCommentsCount})</h3>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 bg-muted rounded-full" />
                  <div className="space-y-1">
                    <div className="h-4 w-24 bg-muted rounded" />
                    <div className="h-3 w-32 bg-muted rounded" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-4 w-full bg-muted rounded" />
                  <div className="h-4 w-3/4 bg-muted rounded" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          コメント ({comments.length})
        </h3>
      </div>

      {/* Comment form */}
      {currentUser ? (
        <Card>
          <CardContent className="pt-6">
            <div className="flex gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                <AvatarFallback>
                  <User className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-3">
                <Textarea
                  placeholder="記事への感想や意見をお聞かせください..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="min-h-[80px] resize-none"
                />
                <div className="flex justify-end">
                  <Button
                    onClick={handleSubmitComment}
                    disabled={!newComment.trim() || submitting}
                    size="sm"
                    className="hover:bg-primary/90"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    {submitting ? '投稿中...' : 'コメント投稿'}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground mb-4">
              コメントを投稿するにはログインが必要です
            </p>
            <Button variant="outline" className="hover:bg-transparent">ログイン</Button>
          </CardContent>
        </Card>
      )}

      {/* Reply form */}
      {replyToId && currentUser && (
        <Card className="bg-muted/50">
          <CardContent className="pt-6">
            <div className="flex gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                <AvatarFallback>
                  <User className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-3">
                <Textarea
                  placeholder="返信を入力してください..."
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  className="min-h-[60px] resize-none"
                />
                <div className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setReplyToId(null)}
                    className="hover:bg-transparent"
                  >
                    キャンセル
                  </Button>
                  <Button
                    onClick={handleSubmitReply}
                    disabled={!replyContent.trim() || submitting}
                    size="sm"
                    className="hover:bg-primary/90"
                  >
                    <Reply className="h-4 w-4 mr-2" />
                    {submitting ? '返信中...' : '返信'}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Comments list */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <Card>
            <CardContent className="pt-6 text-center">
              <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                まだコメントがありません。最初にコメントを投稿してみませんか？
              </p>
            </CardContent>
          </Card>
        ) : (
          comments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              onReply={handleReply}
              onLike={handleLike}
              currentUser={currentUser}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default CommentSection;