import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginModal from "@/components/LoginModal";
import RegisterModal from "@/components/RegisterModal";
import Header from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Eye, MessageCircle, ThumbsUp, Heart, TrendingUp, Users, Star, MessageSquare, Zap } from "lucide-react";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState("すべて");
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const navigate = useNavigate();

  // Top Story - Featured Article
  const topStory = {
    id: "1",
    title: "【登壇者続々決定】同日開催　自費研ナースカンファレンス×自費研美容医療EXPO2025",
    excerpt: "2025年8月28日（木）、原宿で開催される自費研ナースカンファレンスと自費研美容医療EXPO2025の講演者情報とイベント概要をお届けします。最新の美容医療技術と看護師のスキル向上を同時に学べる貴重な機会です。",
    author: "自費研編集部",
    category: "イベント",
    readTime: "3分",
    likes: 145,
    comments: 28,
    views: 3200,
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/432c99a1370007afc67db2b0eb222a41.png",
    isHot: true,
    pickCount: 89
  };

  // Today's News
  const todayNews = [
    {
      id: "2",
      title: "【フェムメディカル協会】第一回オンライン学術集会　実施レポート",
      excerpt: "フェムメディカル協会の初回オンライン学術集会の実施報告。女性医療の知識共有と医院経営の課題解決に焦点を当てた内容をお届けします。",
      author: "フェムメディカル協会",
      category: "学術",
      readTime: "5分",
      likes: 98,
      comments: 15,
      views: 2100,
      imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/d92a507621c9d3be376a6833b7a64432.png",
      pickCount: 45
    },
    {
      id: "3",
      title: "美容医療の最新トレンドと技術革新について",
      excerpt: "美容医療業界の最新動向と技術革新に関する包括的な分析。患者のニーズの変化と医療技術の進歩について詳しく解説します。",
      author: "美容医療研究会",
      category: "技術",
      readTime: "6分",
      likes: 167,
      comments: 32,
      views: 2850,
      imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/9116e29cb159eb5022d2dc6fdc52b4b7.jpg",
      pickCount: 78
    },
    {
      id: "4",
      title: "ナースの成長に学びの一歩を『自費研ナースカンファレンス』",
      excerpt: "2025年8月28日（木）、原宿で開催されるナースカンファレンス。看護師のスキル向上を支援する包括的なプログラムを紹介。",
      author: "自費研編集部",
      category: "教育",
      readTime: "3分",
      likes: 134,
      comments: 19,
      views: 2400,
      imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/9116e29cb159eb5022d2dc6fdc52b4b7.jpg",
      pickCount: 56
    }
  ];

  // Trending Topics
  const trendingTopics = [
    { name: "自費診療", count: 245 },
    { name: "美容医療", count: 189 },
    { name: "デジタル歯科", count: 156 },
    { name: "AI診断", count: 134 },
    { name: "遠隔医療", count: 98 }
  ];

  // Featured Comments
  const featuredComments = [
    {
      id: "5",
      text: "このセミナーは非常に実践的で、すぐに臨床に活かせる内容でした。特にデジタル技術の応用について詳しく学べて良かったです。",
      author: "田中 太郎",
      profession: "歯科医師",
      articleTitle: "デジタル歯科の未来と現在の応用",
      articleId: "6",
      likes: 24,
      avatar: "https://api.dicebear.com/7.x/personas/svg?seed=tanaka"
    },
    {
      id: "7", 
      text: "美容医療の安全性について、ガイドラインが更新されたのは良いニュースです。患者さんへの説明でも参考にしています。",
      author: "佐藤 花子",
      profession: "医師",
      articleTitle: "美容医療の最新トレンドと技術革新について",
      articleId: "3",
      likes: 18,
      avatar: "https://api.dicebear.com/7.x/personas/svg?seed=sato"
    },
    {
      id: "8",
      text: "経営面での参考になる内容が多く、スタッフ教育にも活用させていただいています。",
      author: "山田 次郎",
      profession: "クリニック経営者",
      articleTitle: "自費診療クリニックの経営戦略セミナー開催報告",
      articleId: "9",
      likes: 31,
      avatar: "https://api.dicebear.com/7.x/personas/svg?seed=yamada"
    }
  ];

  // Latest News
  const latestNews = [
    {
      id: "10",
      title: "第25回 日本抗加齢医学会総会 開催決定",
      time: "2時間前",
      category: "学会"
    },
    {
      id: "11",
      title: "医療機器安全性に関する新ガイドライン発表",
      time: "4時間前", 
      category: "ガイドライン"
    },
    {
      id: "12",
      title: "美容医療における新技術の臨床応用報告",
      time: "6時間前",
      category: "技術"
    },
    {
      id: "13",
      title: "歯科医師向けオンライン研修プログラム開始",
      time: "8時間前",
      category: "教育"
    },
    {
      id: "14",
      title: "医療従事者向けメンタルヘルスサポート拡充",
      time: "10時間前",
      category: "サポート"
    }
  ];

  const categories = ["すべて", "イベント", "学術", "技術", "経営", "ガイドライン", "教育"];

  const handleArticleClick = (id: string) => {
    navigate(`/article/${id}`);
  };

  const handleSwitchToRegister = () => {
    setIsLoginModalOpen(false);
    setIsRegisterModalOpen(true);
  };

  const handleSwitchToLogin = () => {
    setIsRegisterModalOpen(false);
    setIsLoginModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero/Top Story Section */}
      <section className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="h-6 w-6 text-red-500" />
            <h2 className="text-2xl font-bold text-gray-900">Top Story</h2>
          </div>
          
          <Card 
            className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow border-0 shadow-sm"
            onClick={() => handleArticleClick(topStory.id)}
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative">
                <img
                  src={topStory.imageUrl}
                  alt={topStory.title}
                  className="w-full h-64 md:h-full object-cover"
                />
                {topStory.isHot && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                    HOT
                  </div>
                )}
              </div>
              <div className="p-6 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                    {topStory.category}
                  </Badge>
                  <div className="flex items-center text-sm text-gray-500 gap-4">
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {topStory.pickCount} picks
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      {topStory.views.toLocaleString()}
                    </span>
                  </div>
                </div>
                <h1 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">
                  {topStory.title}
                </h1>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {topStory.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>by {topStory.author}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {topStory.readTime}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="flex items-center gap-1 text-gray-500 hover:text-red-500 transition-colors">
                      <Heart className="h-4 w-4" />
                      {topStory.likes}
                    </button>
                    <button className="flex items-center gap-1 text-gray-500 hover:text-blue-500 transition-colors">
                      <MessageCircle className="h-4 w-4" />
                      {topStory.comments}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Today's News */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Today's News</h2>
              <div className="flex gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="text-xs"
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
            
            <div className="space-y-6">
              {todayNews.map((article) => (
                <Card 
                  key={article.id}
                  className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow border-0 shadow-sm"
                  onClick={() => handleArticleClick(article.id)}
                >
                  <CardContent className="p-6">
                    <div className="flex gap-6">
                      <div className="w-32 h-24 flex-shrink-0">
                        <img
                          src={article.imageUrl}
                          alt={article.title}
                          className="w-full h-full object-cover rounded"
                        />
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {article.category}
                          </Badge>
                          <span className="flex items-center gap-1 text-xs text-gray-500">
                            <Users className="h-3 w-3" />
                            {article.pickCount} picks
                          </span>
                        </div>
                        <h3 className="font-bold text-lg text-gray-900 leading-tight hover:text-blue-600 transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                          {article.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span>by {article.author}</span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {article.readTime}
                            </span>
                            <span className="flex items-center gap-1">
                              <Eye className="h-3 w-3" />
                              {article.views.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <button className="flex items-center gap-1 text-gray-400 hover:text-red-500 transition-colors">
                              <Heart className="h-4 w-4" />
                              <span className="text-xs">{article.likes}</span>
                            </button>
                            <button className="flex items-center gap-1 text-gray-400 hover:text-blue-500 transition-colors">
                              <MessageCircle className="h-4 w-4" />
                              <span className="text-xs">{article.comments}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More Button */}
            <div className="text-center mt-8">
              <Button variant="outline" size="lg" className="px-8">
                もっと見る
              </Button>
            </div>

            {/* Featured Comments Section */}
            <section className="mt-16">
              <div className="flex items-center gap-2 mb-6">
                <MessageSquare className="h-6 w-6 text-blue-500" />
                <h2 className="text-2xl font-bold text-gray-900">注目のコメント</h2>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredComments.map((comment) => (
                  <Card key={comment.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-3 mb-4">
                        <img 
                          src={comment.avatar} 
                          alt={comment.author}
                          className="w-12 h-12 rounded-full flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-900 text-sm">{comment.author}</h4>
                          <p className="text-xs text-gray-500">{comment.profession}</p>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-400">
                          <Heart className="h-4 w-4" />
                          {comment.likes}
                        </div>
                      </div>
                      
                      <blockquote className="text-gray-700 text-sm leading-relaxed mb-4 italic">
                        "{comment.text}"
                      </blockquote>
                      
                      <div className="border-t pt-3">
                        <p 
                          className="text-xs text-blue-600 cursor-pointer hover:text-blue-800 font-medium"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleArticleClick(comment.articleId);
                          }}
                        >
                          {comment.articleTitle}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Latest News Section */}
            <section className="mt-16">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Zap className="h-6 w-6 text-orange-500" />
                  <h2 className="text-2xl font-bold text-gray-900">新着ニュース</h2>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => navigate('/news')}
                >
                  すべて見る
                </Button>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                {latestNews.map((news) => (
                  <Card 
                    key={news.id} 
                    className="border-0 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => handleArticleClick(news.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-gray-900 text-sm leading-tight mb-2 hover:text-blue-600 transition-colors">
                            {news.title}
                          </h3>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Badge variant="outline" className="text-xs px-2 py-0">
                              {news.category}
                            </Badge>
                            <span>{news.time}</span>
                          </div>
                        </div>
                        <div className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0 mt-2"></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trending Topics */}
            <Card className="border-0 shadow-sm">
              <div className="p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-orange-500" />
                  トレンド
                </h3>
                <div className="space-y-3">
                  {trendingTopics.map((topic, index) => (
                    <div key={topic.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-gray-400">#{index + 1}</span>
                        <span className="font-medium text-gray-900 cursor-pointer hover:text-blue-600 transition-colors">
                          {topic.name}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500">{topic.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Premium Membership */}
            <Card className="border-0 shadow-sm bg-gradient-to-br from-blue-600 to-blue-700 text-white">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Star className="h-5 w-5 text-yellow-400" />
                  <h3 className="font-bold text-lg">プレミアム会員</h3>
                </div>
                <p className="text-sm mb-4 opacity-90">
                  限定記事、専門家への質問、セミナー優待など特典満載
                </p>
                <ul className="space-y-2 text-sm mb-4 opacity-90">
                  <li>• 限定記事の閲覧</li>
                  <li>• セミナー優待価格</li>
                  <li>• 専門家への質問機能</li>
                  <li>• 月刊レポートの配信</li>
                </ul>
                <Button 
                  className="w-full bg-white text-blue-600 hover:bg-gray-100 font-medium"
                  onClick={() => setIsRegisterModalOpen(true)}
                >
                  無料登録する
                </Button>
              </div>
            </Card>


            {/* Quick Links */}
            <Card className="border-0 shadow-sm">
              <div className="p-6">
                <h3 className="font-bold text-lg mb-4">カテゴリー</h3>
                <div className="space-y-2">
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start hover:bg-gray-100"
                    onClick={() => navigate('/news')}
                  >
                    ニュース
                  </Button>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start hover:bg-gray-100"
                    onClick={() => navigate('/medical-treatment')}
                  >
                    医科治療
                  </Button>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start hover:bg-gray-100"
                    onClick={() => navigate('/dental-treatment')}
                  >
                    歯科治療
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div 
                className="text-2xl font-bold text-blue-400 mb-4 cursor-pointer hover:opacity-80 transition-opacity"
                onClick={() => navigate('/')}
              >
                自費研.jp
              </div>
              <p className="text-sm text-gray-400">
                医療専門家のための自費診療情報プラットフォーム
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">コンテンツ</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button 
                    onClick={() => navigate('/news')}
                    className="hover:text-white transition-colors text-left"
                  >
                    ニュース
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigate('/medical-treatment')}
                    className="hover:text-white transition-colors text-left"
                  >
                    医科治療
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigate('/dental-treatment')}
                    className="hover:text-white transition-colors text-left"
                  >
                    歯科治療
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">サポート</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button className="hover:text-white transition-colors text-left">
                    お問い合わせ
                  </button>
                </li>
                <li>
                  <button className="hover:text-white transition-colors text-left">
                    利用規約
                  </button>
                </li>
                <li>
                  <button className="hover:text-white transition-colors text-left">
                    プライバシーポリシー
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">フォローする</h4>
              <p className="text-sm text-gray-400 mb-4">
                最新情報をお届けします
              </p>
              <div className="flex gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold hover:bg-blue-700 cursor-pointer transition-colors">f</div>
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold hover:bg-blue-700 cursor-pointer transition-colors">T</div>
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold hover:bg-blue-700 cursor-pointer transition-colors">in</div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            © 2024 自費研.jp All rights reserved.
          </div>
        </div>
      </footer>

      {/* Modals */}
      <LoginModal 
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSwitchToRegister={handleSwitchToRegister}
      />
      <RegisterModal 
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        onSwitchToLogin={handleSwitchToLogin}
      />
    </div>
  );
};

export default Index;