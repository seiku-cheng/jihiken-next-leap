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
    if (liked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setLiked(!liked);
  };

  const handleFollow = () => {
    setFollowing(!following);
  };

  return (
    <Card className="group hover:shadow-[var(--shadow-hover)] transition-all duration-200 overflow-hidden">
      <CardHeader className="p-0">
        <div className="aspect-video overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          />
        </div>
      </CardHeader>
      
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="secondary" className="text-xs">
            {category}
          </Badge>
          <span className="text-xs text-muted-foreground">{readTime}</span>
        </div>
        
        <h3 className="font-bold text-lg mb-3 line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {excerpt}
        </p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-medical-light flex items-center justify-center">
              <User className="h-4 w-4 text-medical-gray" />
            </div>
            <span className="text-sm font-medium">{author}</span>
          </div>
          
          <Button
            variant={following ? "default" : "outline"}
            size="sm"
            onClick={handleFollow}
            className="text-xs"
          >
            {following ? "フォロー中" : "フォロー"}
          </Button>
        </div>
      </CardContent>
      
      <CardFooter className="px-6 py-4 border-t">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              className={`text-xs ${liked ? 'text-red-500' : 'text-muted-foreground'}`}
            >
              <Heart className={`h-4 w-4 mr-1 ${liked ? 'fill-current' : ''}`} />
              {likes}
            </Button>
            
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
              <MessageCircle className="h-4 w-4 mr-1" />
              {comments}
            </Button>
            
            <div className="flex items-center text-xs text-muted-foreground">
              <Eye className="h-4 w-4 mr-1" />
              {views}
            </div>
          </div>
          
          <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
            <Share2 className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default NewsCard;