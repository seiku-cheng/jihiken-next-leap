import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

interface FeaturedComment {
  author: string;
  role: string;
  time: string;
  avatar: string;
  text: string;
  highlight?: string;
  source?: string;
}

const featuredComments: FeaturedComment[] = [
  {
    author: "自費研編集部",
    role: "医師向けセミナー運営",
    time: "3時間前",
    avatar: "https://jihiken.jp/wp-content/uploads/2025/07/432c99a1370007afc67db2b0eb222a41.png",
    text: "【登壇者続々決定】同日開催 自費研ナースカンファレンス×自費研美容医療EXPO2025。自由診療の最新トレンドや医院経営のノウハウを学べるセミナーです。",
    highlight: "自費診療・医院経営の最新セミナー情報を原宿で開催",
    source: "自費研.jp・2025年8月28日"
  },
  {
    author: "フェムメディカル協会",
    role: "女性医療学術団体",
    time: "5時間前",
    avatar: "https://jihiken.jp/wp-content/uploads/2025/07/d92a507621c9d3be376a6833b7a64432.png",
    text: "第一回オンライン学術集会を開催。女性医療の知識共有や医院経営の課題解決に役立つ内容が盛りだくさんでした。",
    highlight: "女性医療・医院経営のための学術集会レポート",
    source: "自費研.jp・2025年7月"
  },
  {
    author: "自費研美容医療EXPO運営",
    role: "美容医療イベント事務局",
    time: "8時間前",
    avatar: "https://jihiken.jp/wp-content/uploads/2025/07/9116e29cb159eb5022d2dc6fdc52b4b7.jpg",
    text: "『私の美容医療』をテーマにしたEXPO2025を原宿で開催。医師・歯科医師のための自由診療や医院経営の最新情報を提供します。",
    highlight: "美容医療EXPO2025で医院経営のヒントを発信",
    source: "自費研.jp・2025年8月"
  }
];

const FeaturedComments = () => (
  <section className="container mx-auto px-0 mb-12">
    <h2 className="text-2xl font-bold mb-6">注目のコメント</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {featuredComments.map((comment, idx) => (
        <Card key={idx} className="flex flex-col h-full">
          <CardHeader className="flex flex-row items-center gap-3 pb-0">
            <img src={comment.avatar} alt={comment.author} className="w-10 h-10 rounded-full object-cover" />
            <div>
              <div className="font-bold">{comment.author}</div>
              <div className="text-xs text-muted-foreground">{comment.role}・{comment.time}</div>
            </div>
          </CardHeader>
          <CardContent className="pt-4 pb-2 flex-1 flex flex-col">
            <div className="text-sm text-muted-foreground mb-4 line-clamp-4">{comment.text}</div>
            <div className="mt-auto">
              {comment.highlight && (
                <div className="font-bold text-base">{comment.highlight}</div>
              )}
            </div>
          </CardContent>
          <CardFooter className="pt-2">
            <div className="text-xs text-muted-foreground">{comment.source}</div>
          </CardFooter>
        </Card>
      ))}
    </div>
  </section>
);

export default FeaturedComments;