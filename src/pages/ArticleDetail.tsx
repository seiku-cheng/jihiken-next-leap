import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowLeft, Calendar, Clock, Eye, Heart, ThumbsUp, Users, Share2, User } from "lucide-react";
import Header from "@/components/Header";
import CommentSection from "@/components/CommentSection";
import { engagementApi, userApi } from "@/services/api";
import { User as UserType } from "@/types";

// Mock article data - in a real app, this would come from an API
const mockArticleData = {
  "1": {
    id: "1",
    title: "【登壇者続々決定】同日開催 自費研ナースカンファレンス×自費研美容医療EXPO2025",
    excerpt: "2025年8月28日（木）、原宿で開催される自費研ナースカンファレンスと自費研美容医療EXPO2025の講演者情報とイベント概要。",
    content: `
      <h2>医療従事者向けの大規模イベントが原宿で開催</h2>
      
      <p>2025年8月28日（木）、東京・原宿において「自費研ナースカンファレンス」と「自費研美容医療EXPO2025」が同日開催されます。このイベントは、自費診療に携わる医療従事者の皆様に最新の知識と技術をお届けする貴重な機会となります。</p>
      
      <h3>イベントの特徴</h3>
      
      <ul>
        <li><strong>実践的な学習機会</strong>: 現場で即座に活用できる技術やノウハウを学べます</li>
        <li><strong>ネットワーキング</strong>: 同業者との交流を通じて新たなビジネスチャンスを発見</li>
        <li><strong>最新トレンド</strong>: 美容医療の最新動向と市場分析を提供</li>
        <li><strong>経営ノウハウ</strong>: 自費診療クリニックの経営戦略について深く学習</li>
      </ul>
      
      <h3>対象者</h3>
      
      <p>本イベントは以下のような方々を対象としています：</p>
      
      <ul>
        <li>美容医療に従事する医師・看護師</li>
        <li>自費診療クリニックの経営者・管理者</li>
        <li>美容医療分野への参入を検討している医療従事者</li>
        <li>最新の美容医療技術に興味のある方</li>
      </ul>
      
      <h3>主要な講演テーマ</h3>
      
      <ol>
        <li><strong>最新の美容医療技術と安全性</strong><br>
        最新機器の効果的な使用方法と、患者の安全を最優先とした施術方法について解説します。</li>
        
        <li><strong>患者満足度向上のためのコミュニケーション技術</strong><br>
        患者との信頼関係構築と、期待値管理の重要性について実例を交えて説明します。</li>
        
        <li><strong>自費診療クリニックの経営戦略</strong><br>
        収益性の向上と持続可能な経営モデルの構築について、成功事例をもとに解説します。</li>
        
        <li><strong>医療法規制の最新動向と対応策</strong><br>
        法的コンプライアンスを確保しながら、効果的なマーケティングを行う方法を紹介します。</li>
      </ol>
      
      <h3>参加メリット</h3>
      
      <p>このイベントに参加することで、以下のような具体的なメリットを得ることができます：</p>
      
      <ul>
        <li>業界の第一線で活躍する専門家から直接学べる</li>
        <li>最新の技術や製品に実際に触れる機会</li>
        <li>同業者とのネットワーク構築</li>
        <li>実務に即活用できる資料とノウハウの提供</li>
        <li>質疑応答時間での個別相談機会</li>
      </ul>
      
      <h3>申込み方法</h3>
      
      <p>参加をご希望の方は、事前申込みが必要です。定員に達し次第、申込みを締切らせていただきますので、お早めにお申込みください。</p>
      
      <p>このような包括的なイベントは年に数回しか開催されません。美容医療分野でのスキルアップとビジネス展開をお考えの方は、ぜひこの機会をお見逃しなく。</p>
    `,
    author: {
      id: "1",
      name: "自費研編集部",
      avatar: "https://jihiken.jp/wp-content/uploads/2025/07/432c99a1370007afc67db2b0eb222a41.png",
      role: "admin" as const,
      specialty: "美容医療",
      isVerified: true,
      email: "admin@jihiken.jp",
      bio: "自費診療の情報発信を行っています",
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2025-07-01')
    },
    category: "イベント",
    tags: ["セミナー", "美容医療", "看護師", "医師", "経営"],
    readTime: "3分",
    likes: 145,
    helpful: 67,
    support: 34,
    comments: 28,
    views: 3200,
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/432c99a1370007afc67db2b0eb222a41.png",
    publishedAt: new Date('2025-07-30T08:00:00Z'),
    updatedAt: new Date('2025-07-30T08:00:00Z')
  }
};

const ArticleDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const [liked, setLiked] = useState(false);
  const [isHelpful, setIsHelpful] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [likes, setLikes] = useState(0);
  const [helpful, setHelpful] = useState(0);
  const [support, setSupport] = useState(0);
  const [loading, setLoading] = useState(false);

  // Get the article data
  const article = id ? mockArticleData[id as keyof typeof mockArticleData] : null;

  useEffect(() => {
    if (!article) return;
    
    const initializeComponent = async () => {
      try {
        const userResponse = await userApi.getCurrentUser();
        if (userResponse.success && userResponse.data) {
          setCurrentUser(userResponse.data);
          
          // Get user's engagements for this article
          const engagementsResponse = await engagementApi.getUserEngagements(userResponse.data.id, article.id);
          if (engagementsResponse.success) {
            const userEngagements = engagementsResponse.data;
            setLiked(userEngagements.some(e => e.type === 'like'));
            setIsHelpful(userEngagements.some(e => e.type === 'helpful'));
            setIsSupported(userEngagements.some(e => e.type === 'support'));
          }
        }
        
        // Get current engagement counts
        const countsResponse = await engagementApi.getEngagementCounts(article.id);
        if (countsResponse.success) {
          setLikes(countsResponse.data.likes);
          setHelpful(countsResponse.data.helpful);
          setSupport(countsResponse.data.support);
        } else {
          // Fallback to article data
          setLikes(article.likes);
          setHelpful(article.helpful);
          setSupport(article.support);
        }
      } catch (error) {
        console.error('Error initializing ArticleDetail:', error);
        // Fallback to article data
        setLikes(article.likes);
        setHelpful(article.helpful);
        setSupport(article.support);
      }
    };

    initializeComponent();
  }, [article]);

  const handleEngagement = async (type: 'like' | 'helpful' | 'support') => {
    if (!currentUser || loading || !article) return;
    
    setLoading(true);
    try {
      const response = await engagementApi.toggleEngagement(currentUser.id, article.id, type);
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

  if (!article) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-12">
          <Card>
            <CardContent className="pt-6 text-center">
              <h1 className="text-2xl font-bold mb-4">記事が見つかりません</h1>
              <p className="text-muted-foreground mb-6">
                お探しの記事は存在しないか、削除された可能性があります。
              </p>
              <Button onClick={() => navigate('/')}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                ホームに戻る
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Navigation */}
      <div className="border-b">
        <div className="container mx-auto px-4 py-3">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="text-sm"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            記事一覧に戻る
          </Button>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <article className="space-y-10">
            {/* Article Header */}
            <header className="space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{article.category}</Badge>
                {article.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
              
              <h1 className="text-3xl lg:text-4xl font-bold leading-tight text-gray-900 dark:text-gray-100">
                {article.title}
              </h1>
              
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed font-light">
                {article.excerpt}
              </p>
              
              {/* Author and Meta */}
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={article.author.avatar} alt={article.author.name} />
                      <AvatarFallback>
                        <User className="h-8 w-8" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-lg">{article.author.name}</span>
                        {article.author.isVerified && (
                          <Badge variant="secondary" className="text-xs">認定</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">
                        {article.author.specialty}
                      </p>
                      {article.author.bio && (
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {article.author.bio}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>公開日: {new Date(article.publishedAt).toLocaleDateString('ja-JP')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>読了時間: {article.readTime}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4" />
                      <span>閲覧数: {article.views.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </header>

            {/* Article Image */}
            {article.imageUrl && (
              <div className="rounded-xl overflow-hidden shadow-lg">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                />
              </div>
            )}

            {/* Article Content */}
            <div className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-sm border">
              <div 
                className="prose prose-lg max-w-none 
                  prose-headings:font-bold prose-headings:text-gray-900 dark:prose-headings:text-gray-100
                  prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:pb-3 prose-h2:border-b prose-h2:border-gray-200
                  prose-h3:text-xl prose-h3:mt-10 prose-h3:mb-4
                  prose-p:leading-relaxed prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-p:text-lg prose-p:mb-6
                  prose-li:leading-relaxed prose-li:text-gray-700 dark:prose-li:text-gray-300 prose-li:text-lg
                  prose-ul:my-6 prose-ol:my-6
                  prose-strong:text-gray-900 dark:prose-strong:text-gray-100
                  prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:bg-gray-50 prose-blockquote:p-4 prose-blockquote:rounded-r-lg"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            </div>

            {/* Engagement Section */}
            <Card className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 border-2">
              <CardContent className="pt-8 pb-8">
                <div className="text-center space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">この記事はいかがでしたか？</h3>
                    <p className="text-sm text-muted-foreground">ご感想をお聞かせください</p>
                  </div>
                  <div className="flex justify-center gap-6">
                    <Button
                      variant="outline"
                      onClick={() => handleEngagement('like')}
                      disabled={loading}
                      size="lg"
                      className={`flex-1 max-w-40 transition-all duration-200 hover:bg-transparent hover:scale-105 ${
                        liked 
                          ? 'text-red-500 border-red-500 bg-red-50 hover:bg-red-50 shadow-md' 
                          : 'hover:text-red-500 hover:border-red-500 hover:shadow-md'
                      }`}
                    >
                      <Heart className={`h-5 w-5 mr-2 ${liked ? 'fill-current' : ''}`} />
                      <div className="flex flex-col items-center">
                        <span className="text-sm font-medium">いいね</span>
                        <span className="text-xs">({likes})</span>
                      </div>
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => handleEngagement('helpful')}
                      disabled={loading}
                      size="lg"
                      className={`flex-1 max-w-40 transition-all duration-200 hover:bg-transparent hover:scale-105 ${
                        isHelpful 
                          ? 'text-blue-500 border-blue-500 bg-blue-50 hover:bg-blue-50 shadow-md' 
                          : 'hover:text-blue-500 hover:border-blue-500 hover:shadow-md'
                      }`}
                    >
                      <ThumbsUp className={`h-5 w-5 mr-2 ${isHelpful ? 'fill-current' : ''}`} />
                      <div className="flex flex-col items-center">
                        <span className="text-sm font-medium">参考になった</span>
                        <span className="text-xs">({helpful})</span>
                      </div>
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => handleEngagement('support')}
                      disabled={loading}
                      size="lg"
                      className={`flex-1 max-w-40 transition-all duration-200 hover:bg-transparent hover:scale-105 ${
                        isSupported 
                          ? 'text-green-500 border-green-500 bg-green-50 hover:bg-green-50 shadow-md' 
                          : 'hover:text-green-500 hover:border-green-500 hover:shadow-md'
                      }`}
                    >
                      <Users className={`h-5 w-5 mr-2 ${isSupported ? 'fill-current' : ''}`} />
                      <div className="flex flex-col items-center">
                        <span className="text-sm font-medium">応援</span>
                        <span className="text-xs">({support})</span>
                      </div>
                    </Button>
                  </div>
                  <div className="pt-4 border-t">
                    <Button variant="outline" size="lg" className="hover:bg-transparent hover:scale-105 transition-all duration-200">
                      <Share2 className="h-5 w-5 mr-2" />
                      この記事をシェア
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Comments Section */}
            <CommentSection articleId={article.id} initialCommentsCount={article.comments} />
          </article>
        </div>
      </main>
    </div>
  );
};

export default ArticleDetail;