import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import NewsCard from "@/components/NewsCard";
import RankingSection from "@/components/RankingSection";
import SeminarSection from "@/components/SeminarSection";
import { NewsScrapingForm } from "@/components/NewsScrapingForm";

const Index = () => {
  const [scrapedNews, setScrapedNews] = useState<any[]>([]);
  const defaultNewsData = [
    {
      title: "ヒアルロン酸ががん進行を促すメカニズムの最新研究結果が発表",
      excerpt: "国際研究チームによる大規模な臨床研究により、ヒアルロン酸の新たな作用機序が明らかになりました。この発見は今後の治療方針に大きな影響を与える可能性があります。",
      author: "田中 美穂",
      category: "研究",
      readTime: "3分",
      likes: 128,
      comments: 24,
      views: 2450,
      imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop",
      isFollowing: false
    },
    {
      title: "美容皮膚科における最新レーザー治療の効果と安全性について",
      excerpt: "新世代のレーザー機器を用いた治療法の臨床結果が報告されました。従来の治療法と比較して、より高い効果と安全性が確認されています。",
      author: "佐藤 健一",
      category: "技術",
      readTime: "5分",
      likes: 95,
      comments: 18,
      views: 1920,
      imageUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop",
      isFollowing: true
    },
    {
      title: "予防歯科の保険外診療における患者説明の重要ポイント",
      excerpt: "患者満足度を向上させる説明方法と、効果的なコミュニケーション戦略について実践的なアプローチを解説します。",
      author: "山田 雄二",
      category: "診療",
      readTime: "4分",
      likes: 76,
      comments: 12,
      views: 1680,
      imageUrl: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&h=400&fit=crop",
      isFollowing: false
    },
    {
      title: "オンライン診療と自費診療を組み合わせた新しいサービスモデル",
      excerpt: "テクノロジーを活用した革新的な医療サービスの事例をご紹介。患者利便性と医療の質の両立を実現する方法を探ります。",
      author: "鈴木 智子",
      category: "イノベーション",
      readTime: "6分",
      likes: 143,
      comments: 31,
      views: 2870,
      imageUrl: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&h=400&fit=crop",
      isFollowing: true
    }
  ];

  const newsData = scrapedNews.length > 0 ? scrapedNews : defaultNewsData;

  const handleNewsScraped = (articles: any[]) => {
    setScrapedNews(articles);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      
      {/* News Scraping Form */}
      <div className="container mx-auto px-4 py-8">
        <NewsScrapingForm onNewsScraped={handleNewsScraped} />
      </div>
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* News Articles */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold">
                {scrapedNews.length > 0 ? 'jihiken.jp 最新ニュース' : '最新ニュース'}
              </h2>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full cursor-pointer">すべて</span>
                <span className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">研究</span>
                <span className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">技術</span>
                <span className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">診療</span>
              </div>
            </div>
            
            <div className="space-y-8">
              {newsData.map((article, index) => (
                <NewsCard key={index} {...article} />
              ))}
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-8">
            <RankingSection />
            
            {/* Member Benefits Card */}
            <div className="bg-gradient-to-br from-medical-primary to-medical-green text-white p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">メンバーズ特典</h3>
              <ul className="space-y-2 text-sm mb-4">
                <li>• 限定記事の閲覧</li>
                <li>• セミナー優待価格</li>
                <li>• 専門家への質問機能</li>
                <li>• 月刊レポートの配信</li>
              </ul>
              <button className="w-full bg-white text-primary font-medium py-2 rounded hover:bg-white/90 transition-colors">
                無料登録する
              </button>
            </div>
          </div>
        </div>
      </main>

      <SeminarSection />
      
      {/* Footer */}
      <footer className="bg-muted py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold text-primary mb-4">自費研.jp</div>
              <p className="text-sm text-muted-foreground">
                医療専門家のための自費診療情報プラットフォーム
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">コンテンツ</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">ニュース</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">セミナー</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">カタログ</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">求人</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">サポート</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">お問い合わせ</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">利用規約</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">プライバシーポリシー</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">フォローする</h4>
              <p className="text-sm text-muted-foreground mb-4">
                最新情報をお届けします
              </p>
              <div className="flex gap-2">
                <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white text-xs font-bold">f</div>
                <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white text-xs font-bold">T</div>
                <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white text-xs font-bold">in</div>
              </div>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            © 2024 自費研.jp All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
