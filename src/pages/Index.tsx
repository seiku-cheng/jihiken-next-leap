import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import NewsCard from "@/components/NewsCard";
import RankingSection from "@/components/RankingSection";
import SeminarSection from "@/components/SeminarSection";
import { NewsScrapingForm } from "@/components/NewsScrapingForm";
import FeaturedComments from "@/components/FeaturedComments";

const Index = () => {
  const [scrapedNews, setScrapedNews] = useState<any[]>([]);
  const defaultNewsData = [
    {
      title: "【登壇者続々決定】同日開催 自費研ナースカンファレンス×自費研美容医療EXPO2025",
      excerpt: "2025年8月28日（木）、原宿で開催される自費研ナースカンファレンスと自費研美容医療EXPO2025の講演者情報とイベント概要。",
      author: "自費研編集部",
      category: "イベント",
      readTime: "3分",
      likes: 145,
      comments: 28,
      views: 3200,
      imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/432c99a1370007afc67db2b0eb222a41.png",
      isFollowing: false
    },
    {
      title: "【フェムメディカル協会】第一回オンライン学術集会 実施レポート",
      excerpt: "フェムメディカル協会の初回オンライン学術集会の実施報告、女性医療の知識共有に焦点。",
      author: "フェムメディカル協会",
      category: "学術",
      readTime: "5分",
      likes: 98,
      comments: 15,
      views: 2100,
      imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/d92a507621c9d3be376a6833b7a64432.png",
      isFollowing: true
    },
    {
      title: "\"見つかる\"私の美容医療『自費研美容医療EXPO2025』2025年8月28日(木)＠原宿 開催",
      excerpt: "2025年8月28日（木）、原宿で開催される美容医療EXPO2025の詳細、「私の美容医療」をテーマに最新情報を提供。",
      author: "自費研編集部",
      category: "イベント",
      readTime: "4分",
      likes: 167,
      comments: 32,
      views: 2850,
      imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/9116e29cb159eb5022d2dc6fdc52b4b7.jpg",
      isFollowing: false
    },
    {
      title: "ナースの成長に学びの一歩を『自費研ナースカンファレンス』 2025年8月28日(木)＠原宿 開催",
      excerpt: "2025年8月28日（木）、原宿で開催されるナースカンファレンス、看護師のスキル向上を支援。",
      author: "自費研編集部",
      category: "教育",
      readTime: "3分",
      likes: 134,
      comments: 19,
      views: 2400,
      imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/9116e29cb159eb5022d2dc6fdc52b4b7.jpg",
      isFollowing: true
    },
    {
      title: "【期間限定・完全無料】美容医療のプロによる無料コンサルティング募集",
      excerpt: "期間限定で提供される美容医療専門家による無料コンサルティングの募集案内。",
      author: "自費研編集部",
      category: "サービス",
      readTime: "2分",
      likes: 89,
      comments: 12,
      views: 1850,
      imageUrl: "https://jihiken.jp/wp-content/uploads/2025/06/a4cd96bbb2d2ff118cf6b8d843b3d431.png",
      isFollowing: false
    },
    {
      title: "【JIHIKEN PRESS RELEASE】Cellastar × A*STAR × ドクターズファーマシー Xeno-free×杉井方式で培養効率20％向上",
      excerpt: "脂肪由来幹細胞の培養効率20％向上、研究試剤や化粧品原料への応用を発表（2025年6月20日）。",
      author: "自費研プレスリリース",
      category: "プレスリリース",
      readTime: "6分",
      likes: 203,
      comments: 45,
      views: 4200,
      imageUrl: "https://jihiken.jp/wp-content/uploads/2025/06/4df03360540a71b4edc45cf6eaae222d.jpg",
      isFollowing: true
    },
    {
      title: "医療現場へ明治ブランドの「安心と信頼」を── ジェネリック医薬品を担う、Meファルマの展望",
      excerpt: "Meファルマのジェネリック医薬品戦略、「少品種大規模生産」で医療現場を支援（2025年6月16日）。",
      author: "Meファルマ",
      category: "企業",
      readTime: "7分",
      likes: 156,
      comments: 23,
      views: 3100,
      imageUrl: "https://jihiken.jp/wp-content/uploads/2025/06/a4cd96bbb2d2ff118cf6b8d843b3d431.png",
      isFollowing: false
    },
    {
      title: "【JIHIKEN PRESS RELEASE】三菱商事ライフサイエンス株式会社 第25回 日本抗加齢医学会総会 ブース出展のご案内",
      excerpt: "三菱商事ライフサイエンスが2025年6月13日から開催される抗加齢医学会でブース出展（2025年6月10日）。",
      author: "三菱商事ライフサイエンス",
      category: "プレスリリース",
      readTime: "4分",
      likes: 78,
      comments: 8,
      views: 1650,
      imageUrl: "https://jihiken.jp/wp-content/uploads/2025/06/63030372ee8d35c778a0cab5a997d29e.jpg",
      isFollowing: true
    },
    {
      title: "【JIHIKEN PRESS RELEASE】新商品『NMN fáinə premium』 医療機関専売サプリメントとして2025年5月17日に新発売",
      excerpt: "医療専売サプリ「NMN fáinə premium」の2025年5月17日発売を発表（2025年6月9日）。",
      author: "自費研プレスリリース",
      category: "プレスリリース",
      readTime: "3分",
      likes: 112,
      comments: 16,
      views: 2200,
      imageUrl: "https://jihiken.jp/wp-content/uploads/2025/06/63030372ee8d35c778a0cab5a997d29e.jpg",
      isFollowing: false
    },
    {
      title: "【全3回ハイブリッドセミナー開催！ハンズオンあり】韓国発・自然美を極める複合アンチエイジング戦略",
      excerpt: "韓国発の抗衰老セミナー（全3回、実践操作付き）、フィラー、ボトックス、スキンブースターでアジア型自然美を追求。",
      author: "自費研編集部",
      category: "セミナー",
      readTime: "5分",
      likes: 189,
      comments: 34,
      views: 3500,
      imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/0f8a56cbc8190d5dee9d46375094ab8b.png",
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
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {newsData.map((article, index) => (
                <NewsCard key={index} {...article} />
              ))}
            </div>
            <div className="mt-8">

          <FeaturedComments />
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
