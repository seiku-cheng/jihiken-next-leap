import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Eye, ChevronLeft, ChevronRight, Smile } from "lucide-react";
import Header from "@/components/Header";
import { useNavigate } from "react-router-dom";

// Mock dental treatment data based on the website structure
const mockDentalData = [
  {
    id: "28",
    title: "第2回 日本顎顔面美容医療協会 総会",
    excerpt: "顎顔面美容医療の最新動向と治療技術について。審美歯科と美容医療の融合による新しい治療アプローチを詳しく紹介します。",
    category: "学会",
    date: "2025-07-28",
    author: "日本顎顔面美容医療協会",
    views: 3800,
    readTime: "7分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/432c99a1370007afc67db2b0eb222a41.png"
  },
  {
    id: "dental-2",
    title: "Lekarka DREXセミナー レポート",
    excerpt: "最新の歯科治療技術とデジタル歯科の進歩について学ぶセミナーの詳細報告。DX技術を活用した診療効率化の実践例を紹介します。",
    category: "セミナー",
    date: "2025-07-25",
    author: "Lekarka DREX",
    views: 2900,
    readTime: "6分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/d92a507621c9d3be376a6833b7a64432.png"
  },
  {
    id: "dental-3",
    title: "医科の知識を学ぶことの重要性",
    excerpt: "歯科医師が医科知識を習得することの意義と臨床への応用について。全身疾患と口腔疾患の関連性を理解した包括的治療の重要性を解説します。",
    category: "教育",
    date: "2025-07-22",
    author: "統合医療研究会",
    views: 3200,
    readTime: "8分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/9116e29cb159eb5022d2dc6fdc52b4b7.jpg"
  },
  {
    id: "dental-4",
    title: "インプラント治療における安全性の確保",
    excerpt: "インプラント治療の安全性向上と合併症予防のための最新ガイドライン。術前診断から術後管理まで包括的なアプローチを詳しく説明します。",
    category: "インプラント",
    date: "2025-07-20",
    author: "日本口腔インプラント学会",
    views: 4100,
    readTime: "9分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/06/a4cd96bbb2d2ff118cf6b8d843b3d431.png"
  },
  {
    id: "dental-5",
    title: "審美歯科における新しい材料と技術",
    excerpt: "審美歯科治療に使用される最新材料と技術革新について。患者満足度の向上と長期的な治療成果を実現する方法を紹介します。",
    category: "審美歯科",
    date: "2025-07-18",
    author: "審美歯科学会",
    views: 2700,
    readTime: "6分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/06/4df03360540a71b4edc45cf6eaae222d.jpg"
  },
  {
    id: "dental-6",
    title: "デジタル歯科の未来と現在の応用",
    excerpt: "CAD/CAMシステム、3Dプリンティング、AIを活用したデジタル歯科の最新動向。診療の効率化と精度向上について詳しく解説します。",
    category: "デジタル歯科",
    date: "2025-07-15",
    author: "デジタル歯科学会",
    views: 3600,
    readTime: "7分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/06/63030372ee8d35c778a0cab5a997d29e.jpg"
  },
  {
    id: "dental-7",
    title: "歯科クリニック経営の成功要因分析",
    excerpt: "成功している歯科クリニックの経営戦略と運営ノウハウについて。患者獲得から収益向上までの実践的なアプローチを詳しく紹介します。",
    category: "経営",
    date: "2025-07-12",
    author: "歯科経営研究所",
    views: 2500,
    readTime: "5分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/0f8a56cbc8190d5dee9d46375094ab8b.png"
  },
  {
    id: "dental-8",
    title: "小児歯科における予防歯科の重要性",
    excerpt: "小児期からの予防歯科の重要性と効果的な実践方法について。将来的な口腔健康の維持に向けた包括的なアプローチを解説します。",
    category: "小児歯科",
    date: "2025-07-10",
    author: "日本小児歯科学会",
    views: 2800,
    readTime: "6分",
    imageUrl: "https://jihiken.jp/wp-content/uploads/2025/06/a4cd96bbb2d2ff118cf6b8d843b3d431.png"
  }
];

const DentalTreatment = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("すべて");
  const navigate = useNavigate();
  
  const itemsPerPage = 10;
  const categories = ["すべて", "学会", "セミナー", "教育", "インプラント", "審美歯科", "デジタル歯科", "経営", "小児歯科"];
  
  const filteredData = selectedCategory === "すべて" 
    ? mockDentalData 
    : mockDentalData.filter(item => item.category === selectedCategory);
  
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
      <div className="bg-gradient-to-r from-teal-600 to-cyan-700 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center gap-4 mb-4">
            <Smile className="h-10 w-10" />
            <h1 className="text-4xl font-bold">歯科治療</h1>
          </div>
          <p className="text-lg opacity-90">
            歯科医療の最新技術と治療法 - 専門医による実践的な情報をお届け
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

            {/* Dental Treatment Articles */}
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
                        <Badge variant="secondary" className="bg-teal-100 text-teal-800">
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
                      <h2 className="text-xl font-bold text-foreground hover:text-teal-600 transition-colors">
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
                <h3 className="font-bold flex items-center gap-2">
                  <Smile className="h-5 w-5 text-teal-600" />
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
                      className="w-full justify-start hover:bg-teal-50 hover:text-teal-700"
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
                  {mockDentalData.slice(0, 4).map((article) => (
                    <div key={article.id} className="space-y-2 pb-3 border-b border-gray-100 last:border-b-0">
                      <h4 className="font-medium text-sm leading-tight cursor-pointer hover:text-teal-600 transition-colors">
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

            <Card className="bg-teal-50">
              <CardHeader>
                <h3 className="font-bold text-teal-800">歯科医師向けリソース</h3>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="text-teal-700">
                    • 最新の歯科治療ガイドライン
                  </div>
                  <div className="text-teal-700">
                    • 学会・研修会情報
                  </div>
                  <div className="text-teal-700">
                    • デジタル歯科技術
                  </div>
                  <div className="text-teal-700">
                    • 審美歯科の最新動向
                  </div>
                  <div className="text-teal-700">
                    • クリニック経営ノウハウ
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-teal-500 to-cyan-600 text-white">
              <CardHeader>
                <h3 className="font-bold">専門医向けセミナー</h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4 opacity-90">
                  歯科医療の最新技術を学ぶ専門セミナーに参加しませんか？
                </p>
                <Button variant="secondary" size="sm" className="w-full">
                  セミナー情報を見る
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DentalTreatment;