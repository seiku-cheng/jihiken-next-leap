import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, MessageCircle, Share2, Eye, User, ThumbsUp, Users } from "lucide-react";
import { engagementApi, followApi, userApi } from "@/services/api";
import { User as UserType } from "@/types";

interface NewsCardProps {
  id: string;
  title: string;
  excerpt: string;
  author: string | UserType;
  category: string;
  readTime: string;
  likes: number;
  helpful?: number;
  support?: number;
  comments: number;
  views: number;
  imageUrl: string;
  isFollowing?: boolean;
}

const NewsCard = ({ 
  id,
  title, 
  excerpt, 
  author, 
  category, 
  readTime, 
  likes: initialLikes, 
  helpful: initialHelpful = 0,
  support: initialSupport = 0,
  comments, 
  views,
  imageUrl,
  isFollowing = false
}: NewsCardProps) => {
  const [likes, setLikes] = useState(initialLikes);
  const [helpful, setHelpful] = useState(initialHelpful);
  const [support, setSupport] = useState(initialSupport);
  const [liked, setLiked] = useState(false);
  const [isHelpful, setIsHelpful] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [following, setFollowing] = useState(isFollowing);
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Get current user and engagement status
  useEffect(() => {
    const initializeComponent = async () => {
      try {
        const userResponse = await userApi.getCurrentUser();
        if (userResponse.success && userResponse.data) {
          setCurrentUser(userResponse.data);
          
          // Get user's engagements for this article
          const engagementsResponse = await engagementApi.getUserEngagements(userResponse.data.id, id);
          if (engagementsResponse.success) {
            const userEngagements = engagementsResponse.data;
            setLiked(userEngagements.some(e => e.type === 'like'));
            setIsHelpful(userEngagements.some(e => e.type === 'helpful'));
            setIsSupported(userEngagements.some(e => e.type === 'support'));
          }

          // Check if following the author (if author is a User object)
          if (typeof author === 'object' && author.id) {
            const followResponse = await followApi.checkFollowing(userResponse.data.id, author.id, 'user');
            if (followResponse.success) {
              setFollowing(followResponse.data);
            }
          }
        }
      } catch (error) {
        console.error('Error initializing NewsCard:', error);
      }
    };

    initializeComponent();
  }, [id, author]);

  const handleEngagement = async (type: 'like' | 'helpful' | 'support') => {
    if (!currentUser || loading) return;
    
    setLoading(true);
    try {
      const response = await engagementApi.toggleEngagement(currentUser.id, id, type);
      if (response.success) {
        const { engaged, count } = response.data;
        
        switch (type) {
          case 'like':
            setLiked(engaged);
            setLikes(count);
            break;
          case 'helpful':
            setIsHelpful(engaged);
            setHelpful(count);
            break;
          case 'support':
            setIsSupported(engaged);
            setSupport(count);
            break;
        }
      }
    } catch (error) {
      console.error(`Error toggling ${type}:`, error);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    if (!currentUser || loading || typeof author !== 'object' || !author.id) return;
    
    setLoading(true);
    try {
      if (following) {
        const response = await followApi.unfollow(currentUser.id, author.id, 'user');
        if (response.success) {
          setFollowing(false);
        }
      } else {
        const response = await followApi.follow(currentUser.id, author.id, 'user');
        if (response.success) {
          setFollowing(true);
        }
      }
    } catch (error) {
      console.error('Error toggling follow:', error);
    } finally {
      setLoading(false);
    }
  };

  const authorName = typeof author === 'string' ? author : author.name;
  const authorAvatar = typeof author === 'object' ? author.avatar : undefined;

  const handleCardClick = () => {
    navigate(`/article/${id}`);
  };

  const handleButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click when clicking buttons
  };

  return (
    <Card 
      className="flex flex-row items-center gap-4 p-4 hover:shadow-[var(--shadow-hover)] transition-all duration-200 cursor-pointer"
      onClick={handleCardClick}
    >
      {/* 内容区 */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <Badge variant="secondary" className="text-xs">{category}</Badge>
          <span className="text-xs text-muted-foreground">{readTime}</span>
        </div>
        <h3 className="font-bold text-base mb-1 line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground text-xs mb-2 line-clamp-2">{excerpt}</p>
        <div className="flex items-center gap-2 mb-2">
          <div className="w-6 h-6 rounded-full bg-medical-light flex items-center justify-center overflow-hidden">
            {authorAvatar ? (
              <img src={authorAvatar} alt={authorName} className="w-full h-full object-cover" />
            ) : (
              <User className="h-3 w-3 text-medical-gray" />
            )}
          </div>
          <span className="text-xs font-medium">{authorName}</span>
          {typeof author === 'object' && author.id && (
            <Button
              variant={following ? "default" : "outline"}
              size="xs"
              onClick={(e) => {
                handleButtonClick(e);
                handleFollow();
              }}
              disabled={loading}
              className="text-xs px-2 py-1"
            >
              {following ? "フォロー中" : "フォロー"}
            </Button>
          )}
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
          {/* Like Button */}
          <Button
            variant="ghost"
            size="xs"
            onClick={(e) => {
              handleButtonClick(e);
              handleEngagement('like');
            }}
            disabled={loading}
            className={`text-xs px-1 transition-colors hover:bg-transparent ${liked ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'}`}
          >
            <Heart className={`h-3 w-3 mr-1 ${liked ? 'fill-current' : ''}`} />
            {likes}
          </Button>
          
          {/* Helpful Button */}
          <Button
            variant="ghost"
            size="xs"
            onClick={(e) => {
              handleButtonClick(e);
              handleEngagement('helpful');
            }}
            disabled={loading}
            className={`text-xs px-1 transition-colors hover:bg-transparent ${isHelpful ? 'text-blue-500' : 'text-muted-foreground hover:text-blue-500'}`}
          >
            <ThumbsUp className={`h-3 w-3 mr-1 ${isHelpful ? 'fill-current' : ''}`} />
            {helpful}
          </Button>
          
          {/* Support Button */}
          <Button
            variant="ghost"
            size="xs"
            onClick={(e) => {
              handleButtonClick(e);
              handleEngagement('support');
            }}
            disabled={loading}
            className={`text-xs px-1 transition-colors hover:bg-transparent ${isSupported ? 'text-green-500' : 'text-muted-foreground hover:text-green-500'}`}
          >
            <Users className={`h-3 w-3 mr-1 ${isSupported ? 'fill-current' : ''}`} />
            {support}
          </Button>
          
          {/* Comments */}
          <Button 
            variant="ghost" 
            size="xs" 
            className="text-xs px-1 text-muted-foreground hover:text-primary hover:bg-transparent"
            onClick={handleButtonClick}
          >
            <MessageCircle className="h-3 w-3 mr-1" />
            {comments}
          </Button>
          
          {/* Views */}
          <div className="flex items-center text-xs text-muted-foreground">
            <Eye className="h-3 w-3 mr-1" />
            {views}
          </div>
          
          {/* Share */}
          <Button 
            variant="ghost" 
            size="xs" 
            className="text-xs px-1 text-muted-foreground hover:text-primary hover:bg-transparent"
            onClick={handleButtonClick}
          >
            <Share2 className="h-3 w-3" />
          </Button>
        </div>
      </div>
      {/* 图片区 */}
      <div className="w-32 h-20 rounded overflow-hidden flex-shrink-0">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
    </Card>
  );
};

export default NewsCard;