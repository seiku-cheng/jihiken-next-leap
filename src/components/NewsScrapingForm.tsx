import { useState } from 'react';
import { useToast } from "@/components/ui/use-toast"; 
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FirecrawlService } from '@/utils/FirecrawlService';
import { Loader2, Key, Globe } from 'lucide-react';

interface NewsScrapingFormProps {
  onNewsScraped: (articles: any[]) => void;
}

export const NewsScrapingForm = ({ onNewsScraped }: NewsScrapingFormProps) => {
  const { toast } = useToast();
  const [apiKey, setApiKey] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(!!FirecrawlService.getApiKey());

  const handleApiKeySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!apiKey.trim()) return;

    setIsLoading(true);
    try {
      const isValid = await FirecrawlService.testApiKey(apiKey);
      if (isValid) {
        FirecrawlService.saveApiKey(apiKey);
        setHasApiKey(true);
        setApiKey('');
        toast({
          title: "成功",
          description: "Firecrawl APIキーが正常に設定されました",
          duration: 3000,
        });
      } else {
        toast({
          title: "エラー",
          description: "無効なAPIキーです。確認してください。",
          variant: "destructive",
          duration: 3000,
        });
      }
    } catch (error) {
      toast({
        title: "エラー",
        description: "APIキーの検証に失敗しました",
        variant: "destructive",
        duration: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleScrapeJihiken = async () => {
    setIsLoading(true);
    try {
      const result = await FirecrawlService.scrapeWebsite('https://jihiken.jp/news/');
      
      if (result.success && result.data) {
        const articles = FirecrawlService.parseJihikenNews(result.data.markdown);
        
        // Convert to our news format
        const formattedArticles = articles.map((article, index) => ({
          title: article.title,
          excerpt: article.excerpt || "最新の医療ニュースをお届けします。",
          author: "自費研編集部",
          category: article.category,
          readTime: "3分",
          likes: Math.floor(Math.random() * 200) + 50,
          comments: Math.floor(Math.random() * 30) + 5,
          views: Math.floor(Math.random() * 3000) + 500,
          imageUrl: article.imageUrl || `https://images.unsplash.com/photo-${1576091160399 + index}?w=600&h=400&fit=crop`,
          isFollowing: Math.random() > 0.7
        }));

        onNewsScraped(formattedArticles);
        
        toast({
          title: "成功",
          description: `${formattedArticles.length}件のニュース記事を取得しました`,
          duration: 3000,
        });
      } else {
        toast({
          title: "エラー",
          description: result.error || "ウェブサイトのスクレイピングに失敗しました",
          variant: "destructive",
          duration: 3000,
        });
      }
    } catch (error) {
      console.error('Error scraping website:', error);
      toast({
        title: "エラー",
        description: "ウェブサイトのスクレイピングに失敗しました",
        variant: "destructive",
        duration: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (!hasApiKey) {
    return (
      <Card className="w-full max-w-md mx-auto mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="h-5 w-5" />
            Firecrawl API設定
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            jihiken.jpからニュースを取得するには、Firecrawl APIキーが必要です。
            <br />
            <a href="https://firecrawl.dev" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              Firecrawl.dev
            </a>でAPIキーを取得してください。
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleApiKeySubmit} className="space-y-4">
            <Input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="fc-xxxxxxxxxxxxxxxx"
              required
            />
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  検証中...
                </>
              ) : (
                'APIキーを設定'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto mb-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Globe className="h-5 w-5" />
          jihiken.jp ニュース取得
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          最新のニュース記事をjihiken.jpから取得します
        </p>
      </CardHeader>
      <CardContent>
        <Button
          onClick={handleScrapeJihiken}
          disabled={isLoading}
          className="w-full"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ニュース取得中...
            </>
          ) : (
            'jihiken.jpからニュースを取得'
          )}
        </Button>
      </CardContent>
    </Card>
  );
};