import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, Clock } from "lucide-react";

const SeminarSection = () => {
  const seminars = [
    {
      id: 1,
      title: "自費研フェスティバル2025",
      description: "全国の医療従事者が集まる最大規模のイベント。最新の自費診療トレンドと技術を学ぼう。",
      date: "2025年3月15日-16日",
      location: "東京国際フォーラム",
      participants: 1200,
      duration: "2日間",
      price: "早割 ¥25,000",
      originalPrice: "¥30,000",
      imageUrl: "https://jihiken.jp/wp-content/uploads/2025/07/MVSP_jihiken.png",
      isFeatured: true
    },
    {
      id: 2,
      title: "業務改善で売上アップも！ 美容クリニックの運営課題1to1相談会",
      description: "美容クリニックの経営者や管理者が直面する様々な運営課題を解決し、業務改善を通じて売上アップを実現するためのご相談窓口です！",
      date: "平日10:00～19:00",
      location: "大阪メディカルセンター",
      participants: 80,
      duration: "6時間",
      price: "¥15,000",
      imageUrl: "https://jihiken.jp/wp-content/uploads/2024/09/event-71960.png",
      isFeatured: false
    },
    {
      id: 3,
      title: "予防歯科における自費診療の進め方",
      description: "患者満足度を高める予防歯科プログラムの構築方法を学びます。",
      date: "2025年2月28日",
      location: "名古屋コンベンションホール",
      participants: 120,
      duration: "4時間",
      price: "¥12,000",
      imageUrl: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&h=300&fit=crop",
      isFeatured: false
    }
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">注目のセミナー</h2>
          <p className="text-lg text-muted-foreground">
            医療専門家のスキルアップを支援する厳選されたセミナー
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {seminars.map((seminar) => (
            <Card 
              key={seminar.id} 
              className={`group hover:shadow-[var(--shadow-hover)] transition-all duration-200 ${
                seminar.isFeatured ? 'ring-2 ring-primary shadow-lg' : ''
              }`}
            >
              <CardHeader className="p-0">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={seminar.imageUrl}
                    alt={seminar.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                  {seminar.isFeatured && (
                    <Badge className="absolute top-4 left-4 bg-primary">
                      注目イベント
                    </Badge>
                  )}
                  {seminar.originalPrice && (
                    <Badge className="absolute top-4 right-4 bg-medical-green">
                      早割開催中
                    </Badge>
                  )}
                </div>
              </CardHeader>

              <CardContent className="p-6">
                <h3 className="font-bold text-xl mb-3 group-hover:text-primary transition-colors">
                  {seminar.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {seminar.description}
                </p>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{seminar.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{seminar.location}</span>
                  </div>
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      <span>{seminar.participants}名参加予定</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>{seminar.duration}</span>
                    </div>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="px-6 py-4 border-t">
                <div className="flex items-center justify-between w-full">
                  <div className="flex flex-col">
                    <div className="font-bold text-lg text-primary">
                      {seminar.price}
                    </div>
                    {seminar.originalPrice && (
                      <div className="text-sm text-muted-foreground line-through">
                        {seminar.originalPrice}
                      </div>
                    )}
                  </div>
                  <Button className="bg-primary hover:bg-primary/90">
                    詳細・申込
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            すべてのセミナーを見る
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SeminarSection;