import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

const RankingSection = () => {
  const rankingData = [
    {
      rank: 1,
      title: "ヒアルロン酸ががん進行を促すメカニズムの最新研究",
      category: "研究",
      views: "12,500"
    },
    {
      rank: 2,
      title: "自費研フェスティバル2025 開催決定！",
      category: "イベント",
      views: "9,800"
    },
    {
      rank: 3,
      title: "美容皮膚科における最新レーザー治療の動向",
      category: "技術",
      views: "8,200"
    },
    {
      rank: 4,
      title: "予防歯科の保険外診療における患者説明のポイント",
      category: "診療",
      views: "7,600"
    },
    {
      rank: 5,
      title: "オンライン診療と自費診療の組み合わせ事例",
      category: "診療",
      views: "6,900"
    }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          アクセスランキング
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {rankingData.map((item) => (
          <div
            key={item.rank}
            className="flex items-start gap-3 p-3 rounded-lg hover:bg-medical-light transition-colors cursor-pointer"
          >
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
              {item.rank}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-sm line-clamp-2 mb-1">
                {item.title}
              </h4>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{item.category}</span>
                <span>•</span>
                <span>{item.views} views</span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default RankingSection;