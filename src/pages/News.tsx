import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import { useNavigate } from "react-router-dom";

// Mock news data based on the website structure
const mockNewsData = [
  {
    id: "15",
    title: "【登壇者続々決定】同日開催　自費研ナースカンファレンス×自費研美容医療EXPO2025",
    excerpt: "2025年8月28日（木）、原宿で開催される自費研ナースカンファレンスと自費研美容医療EXPO2025の講演者情報とイベント概要をお届けします。",
    category: "イベント",
    date: "2025-07-30",
    author: "自費研編集部",
    views: 3200,
    readTime: "3分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/432c99a1370007afc67db2b0eb222a41.png"
  },
  {
    id: "16", 
    title: "【フェムメディカル協会】第一回オンライン学術集会　実施レポート",
    excerpt: "フェムメディカル協会による初回オンライン学術集会の実施報告。女性医療の知識共有と医院経営の課題解決に焦点を当てた内容をお届けします。",
    category: "学術",
    date: "2025-07-28",
    author: "フェムメディカル協会",
    views: 2100,
    readTime: "5分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/d92a507621c9d3be376a6833b7a64432.png"
  },
  {
    id: "17",
    title: "美容医療の最新トレンドと技術革新について",
    excerpt: "美容医療業界の最新動向と技術革新に関する包括的な分析。患者のニーズの変化と医療技術の進歩について詳しく解説します。",
    category: "技術",
    date: "2025-07-25",
    author: "美容医療研究会",
    views: 2850,
    readTime: "6分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/9116e29cb159eb5022d2dc6fdc52b4b7.jpg"
  },
  {
    id: "18",
    title: "自費診療クリニックの経営戦略セミナー開催報告",
    excerpt: "成功するクリニック経営のポイントを学ぶセミナーの開催報告。収益性向上と患者満足度の両立を図る実践的なノウハウを紹介。",
    category: "経営",
    date: "2025-07-22",
    author: "クリニック経営研究所",
    views: 1950,
    readTime: "4分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/06/a4cd96bbb2d2ff118cf6b8d843b3d431.png"
  },
  {
    id: "19",
    title: "医療機器の安全性と効果に関する最新ガイドライン",
    excerpt: "医療機器の安全性確保と治療効果の向上に関する最新のガイドラインについて、医療従事者が知っておくべき重要なポイントを解説。",
    category: "ガイドライン",
    date: "2025-07-20",
    author: "医療安全委員会",
    views: 1700,
    readTime: "7分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/06/4df03360540a71b4edc45cf6eaae222d.jpg"
  },
  {
    id: "20",
    title: "患者コミュニケーション向上のための研修プログラム",
    excerpt: "患者との信頼関係構築とコミュニケーション技術向上を目的とした研修プログラムの紹介。医療現場での実践的なスキル向上を支援。",
    category: "教育",
    date: "2025-07-18",
    author: "医療コミュニケーション協会",
    views: 2300,
    readTime: "5分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/06/63030372ee8d35c778a0cab5a997d29e.jpg"
  }
];

const News = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("すべて");
  const navigate = useNavigate();
  
  const itemsPerPage = 10;
  const categories = ["すべて", "イベント", "学術", "技術", "経営", "ガイドライン", "教育"];
  
  const filteredNews = selectedCategory === "すべて" 
    ? mockNewsData 
    : mockNewsData.filter(news => news.category === selectedCategory);
  
  const totalPages = Math.ceil(filteredNews.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentNews = filteredNews.slice(startIndex, startIndex + itemsPerPage);

  const handleArticleClick = (id: string) => {
    navigate(`/article/${id}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Page Header */}
      <div className="bg-gradient-to-r from-medical-primary to-medical-green text-white">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold mb-4">ニュース</h1>
          <p className="text-lg opacity-90">
            自費診療に特化した信頼できる最新ニュースを発信
          </p>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Category Filter */}
            <div className="mb-8">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      setSelectedCategory(category);
                      setCurrentPage(1);
                    }}
                    className="hover:bg-primary hover:text-primary-foreground"
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            {/* News Articles */}
            <div className="space-y-6">
              {currentNews.map((article) => (
                <Card 
                  key={article.id} 
                  className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => handleArticleClick(article.id)}
                >
                  <div className="flex gap-6 p-6">
                    <div className="w-48 h-32 flex-shrink-0">
                      <img
                        src={article.imageUrl}
                        alt={article.title}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">{article.category}</Badge>
                        <div className="flex items-center text-sm text-muted-foreground gap-4">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(article.date).toLocaleDateString('ja-JP')}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {article.readTime}
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            {article.views.toLocaleString()}
                          </div>
                        </div>
                      </div>
                      <h2 className="text-xl font-bold text-foreground hover:text-primary transition-colors">
                        {article.title}
                      </h2>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {article.excerpt}
                      </p>
                      <div className="text-sm text-muted-foreground">
                        著者: {article.author}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-12">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="hover:bg-primary hover:text-primary-foreground"
                >
                  <ChevronLeft className="h-4 w-4" />
                  前へ
                </Button>
                
                <div className="flex gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className="hover:bg-primary hover:text-primary-foreground min-w-[40px]"
                    >
                      {page}
                    </Button>
                  ))}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="hover:bg-primary hover:text-primary-foreground"
                >
                  次へ
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <h3 className="font-bold">人気のカテゴリ</h3>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {categories.filter(cat => cat !== "すべて").map((category) => (
                    <Button
                      key={category}
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                      className="w-full justify-start hover:bg-muted hover:text-foreground"
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-bold">最近の投稿</h3>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockNewsData.slice(0, 3).map((article) => (
                    <div key={article.id} className="space-y-2">
                      <h4 className="font-medium text-sm leading-tight cursor-pointer hover:text-primary transition-colors">
                        {article.title}
                      </h4>
                      <div className="text-xs text-muted-foreground">
                        {new Date(article.date).toLocaleDateString('ja-JP')}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default News;