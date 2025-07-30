import { useState } from 'react';
import { useToast } from "@/components/ui/use-toast"; 
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Key, Globe } from 'lucide-react';

interface NewsScrapingFormProps {
  onNewsScraped: (articles: any[]) => void;
}

export const NewsScrapingForm = ({ onNewsScraped }: NewsScrapingFormProps) => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  // FirecrawlService相关逻辑已删除
  // 只显示功能不可用提示

  return (
    <Card className="w-full max-w-md mx-auto mb-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Globe className="h-5 w-5" />
          jihiken.jp ニュース取得
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          ニュース取得機能は現在利用できません。
        </p>
      </CardHeader>
      <CardContent>
        <Button disabled className="w-full">
          ニュース取得機能は停止中です
        </Button>
      </CardContent>
    </Card>
  );
};