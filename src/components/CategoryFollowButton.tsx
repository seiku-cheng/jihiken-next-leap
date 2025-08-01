import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { UserPlus, UserMinus } from "lucide-react";
import { followApi, userApi } from "@/services/api";
import { User as UserType } from "@/types";

interface CategoryFollowButtonProps {
  category: string;
  className?: string;
  size?: "default" | "sm" | "lg" | "xs";
  variant?: "default" | "outline" | "ghost" | "secondary";
}

const CategoryFollowButton = ({ 
  category, 
  className = "",
  size = "sm",
  variant = "outline"
}: CategoryFollowButtonProps) => {
  const [isFollowing, setIsFollowing] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const initializeComponent = async () => {
      try {
        const userResponse = await userApi.getCurrentUser();
        if (userResponse.success && userResponse.data) {
          setCurrentUser(userResponse.data);
          
          // Check if following this category
          const followResponse = await followApi.checkFollowing(userResponse.data.id, category, 'category');
          if (followResponse.success) {
            setIsFollowing(followResponse.data);
          }
        }
      } catch (error) {
        console.error('Error initializing CategoryFollowButton:', error);
      }
    };

    initializeComponent();
  }, [category]);

  const handleToggleFollow = async (e?: React.MouseEvent) => {
    if (e) e.stopPropagation(); // Prevent event bubbling if used inside clickable containers
    
    if (!currentUser || loading) return;
    
    setLoading(true);
    try {
      if (isFollowing) {
        const response = await followApi.unfollow(currentUser.id, category, 'category');
        if (response.success) {
          setIsFollowing(false);
        }
      } else {
        const response = await followApi.follow(currentUser.id, category, 'category');
        if (response.success) {
          setIsFollowing(true);
        }
      }
    } catch (error) {
      console.error('Error toggling category follow:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!currentUser) {
    return null; // Don't show button if user is not logged in
  }

  return (
    <Button
      variant={isFollowing ? "default" : variant}
      size={size}
      onClick={handleToggleFollow}
      disabled={loading}
      className={className}
    >
      {isFollowing ? (
        <>
          <UserMinus className="h-4 w-4 mr-2" />
          フォロー解除
        </>
      ) : (
        <>
          <UserPlus className="h-4 w-4 mr-2" />
          フォロー
        </>
      )}
    </Button>
  );
};

export default CategoryFollowButton;