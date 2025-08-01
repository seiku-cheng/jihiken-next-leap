import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Eye, ChevronLeft, ChevronRight, Stethoscope } from "lucide-react";
import Header from "@/components/Header";
import { useNavigate } from "react-router-dom";

// Mock medical treatment data based on the website structure
const mockMedicalData = [
  {
    id: "21",
    title: "第33回日本美容皮膚科学会総会・学術大会　開催報告",
    excerpt: "美容皮膚科領域の最新知見と技術革新について報告。皮膚科専門医による最新の治療法と臨床研究の成果を詳しく紹介します。",
    category: "学会",
    date: "2025-07-28",
    author: "日本美容皮膚科学会",
    views: 4200,
    readTime: "8分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/432c99a1370007afc67db2b0eb222a41.png"
  },
  {
    id: "22",
    title: "Beauty Punch 2024　イベントレポート",
    excerpt: "美容医療の最新技術と治療法を学ぶイベントの詳細報告。国内外の専門医による講演と実技デモンストレーションの内容をお届けします。",
    category: "イベント",
    date: "2025-07-25",
    author: "Beauty Punch運営委員会",
    views: 3800,
    readTime: "6分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/d92a507621c9d3be376a6833b7a64432.png"
  },
  {
    id: "23",
    title: "Femtechウェビナーシリーズ　女性医療の最前線",
    excerpt: "女性特有の医療課題に焦点を当てたウェビナーシリーズの報告。フェムテック領域の最新動向と臨床応用について詳しく解説します。",
    category: "ウェビナー",
    date: "2025-07-22",
    author: "フェムテック研究会",
    views: 2900,
    readTime: "7分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/9116e29cb159eb5022d2dc6fdc52b4b7.jpg"
  },
  {
    id: "24",
    title: "レーザー治療の安全性と効果　最新ガイドライン",
    excerpt: "美容医療におけるレーザー治療の安全性確保と治療効果の最大化に関する最新ガイドライン。適応症例と注意点について詳しく説明します。",
    category: "ガイドライン",
    date: "2025-07-20",
    author: "レーザー医学会",
    views: 3500,
    readTime: "9分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/06/a4cd96bbb2d2ff118cf6b8d843b3d431.png"
  },
  {
    id: "25",
    title: "美容クリニック経営における患者満足度向上の取り組み",
    excerpt: "患者満足度の向上を通じたクリニック経営の成功事例を紹介。カウンセリング技術から アフターケアまでの包括的なアプローチを解説します。",
    category: "経営",
    date: "2025-07-18",
    author: "美容クリニック経営研究所",
    views: 2700,
    readTime: "5分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/06/4df03360540a71b4edc45cf6eaae222d.jpg"
  },
  {
    id: "26",
    title: "再生医療と美容医学の融合　最新治療法",
    excerpt: "再生医療技術を活用した美容治療の最新動向。幹細胞治療やPRP療法など、次世代の美容医療技術について詳しく紹介します。",
    category: "再生医療",
    date: "2025-07-15",
    author: "再生医療学会",
    views: 4100,
    readTime: "10分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/06/63030372ee8d35c778a0cab5a997d29e.jpg"
  },
  {
    id: "27",
    title: "医療機器の進歩と美容医療への応用",
    excerpt: "最新の医療機器技術が美容医療分野に与える影響と新しい治療の可能性について。機器の安全性と効果的な使用方法を詳しく解説します。",
    category: "医療機器",
    date: "2025-07-12",
    author: "医療機器学会",
    views: 3200,
    readTime: "6分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/0f8a56cbc8190d5dee9d46375094ab8b.png"
  }
];

const MedicalTreatment = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("すべて");
  const navigate = useNavigate();
  
  const itemsPerPage = 10;
  const categories = ["すべて", "学会", "イベント", "ウェビナー", "ガイドライン", "経営", "再生医療", "医療機器"];
  
  const filteredData = selectedCategory === "すべて" 
    ? mockMedicalData 
    : mockMedicalData.filter(item => item.category === selectedCategory);
  
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handleArticleClick = (id: string) => {
    navigate(`/article/${id}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center gap-4 mb-4">
            <Stethoscope className="h-10 w-10" />
            <h1 className="text-4xl font-bold">医科治療</h1>
          </div>
          <p className="text-lg opacity-90">
            現場の声と最新の治療トレンド - 明日から役立つ情報をお届け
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

            {/* Medical Treatment Articles */}
            <div className="space-y-6">
              {currentData.map((article) => (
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
                        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                          {article.category}
                        </Badge>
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
                      <h2 className="text-xl font-bold text-foreground hover:text-blue-600 transition-colors">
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
                <h3 className="font-bold flex items-center gap-2">
                  <Stethoscope className="h-5 w-5 text-blue-600" />
                  治療分野
                </h3>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {categories.filter(cat => cat !== "すべて").map((category) => (
                    <Button
                      key={category}
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                      className="w-full justify-start hover:bg-blue-50 hover:text-blue-700"
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-bold">注目の記事</h3>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockMedicalData.slice(0, 4).map((article) => (
                    <div key={article.id} className="space-y-2 pb-3 border-b border-gray-100 last:border-b-0">
                      <h4 className="font-medium text-sm leading-tight cursor-pointer hover:text-blue-600 transition-colors">
                        {article.title}
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Badge variant="outline" className="text-xs">
                          {article.category}
                        </Badge>
                        <span>{new Date(article.date).toLocaleDateString('ja-JP')}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-blue-50">
              <CardHeader>
                <h3 className="font-bold text-blue-800">医療従事者向けリソース</h3>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="text-blue-700">
                    • 最新の医療ガイドライン
                  </div>
                  <div className="text-blue-700">
                    • 学会・研修会情報
                  </div>
                  <div className="text-blue-700">
                    • 医療機器の安全情報
                  </div>
                  <div className="text-blue-700">
                    • 専門医による解説動画
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MedicalTreatment;