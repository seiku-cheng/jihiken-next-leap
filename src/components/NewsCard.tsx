import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, MessageCircle, Share2, Eye, User } from "lucide-react";

interface NewsCardProps {
  title: string;
  excerpt: string;
  author: string;
  category: string;
  readTime: string;
  likes: number;
  comments: number;
  views: number;
  imageUrl: string;
  isFollowing?: boolean;
}

const NewsCard = ({ 
  title, 
  excerpt, 
  author, 
  category, 
  readTime, 
  likes: initialLikes, 
  comments, 
  views,
  imageUrl,
  isFollowing = false
}: NewsCardProps) => {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const [following, setFollowing] = useState(isFollowing);

  const handleLike = () => {
    setLikes(liked ? likes - 1 : likes + 1);
    setLiked(!liked);
  };

  const handleFollow = () => {
    setFollowing(!following);
  };

  return (
    <Card className="flex flex-row items-center gap-4 p-4 hover:shadow-[var(--shadow-hover)] transition-all duration-200">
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
          <div className="w-6 h-6 rounded-full bg-medical-light flex items-center justify-center">
            <User className="h-3 w-3 text-medical-gray" />
          </div>
          <span className="text-xs font-medium">{author}</span>
          <Button
            variant={following ? "default" : "outline"}
            size="xs"
            onClick={handleFollow}
            className="text-xs px-2 py-1"
          >
            {following ? "フォロー中" : "フォロー"}
          </Button>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <Button
            variant="ghost"
            size="xs"
            onClick={handleLike}
            className={`text-xs px-1 ${liked ? 'text-red-500' : 'text-muted-foreground'}`}
          >
            <Heart className={`h-3 w-3 mr-1 ${liked ? 'fill-current' : ''}`} />
            {likes}
          </Button>
          <Button variant="ghost" size="xs" className="text-xs px-1 text-muted-foreground">
            <MessageCircle className="h-3 w-3 mr-1" />
            {comments}
          </Button>
          <div className="flex items-center text-xs text-muted-foreground">
            <Eye className="h-3 w-3 mr-1" />
            {views}
          </div>
          <Button variant="ghost" size="xs" className="text-xs px-1 text-muted-foreground">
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