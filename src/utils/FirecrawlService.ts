import FirecrawlApp from '@mendable/firecrawl-js';

interface ErrorResponse {
  success: false;
  error: string;
}

interface ScrapeResponse {
  success: true;
  data: {
    markdown: string;
    html: string;
    metadata: {
      title: string;
      description: string;
      language: string;
      sourceURL: string;
    };
  };
}

type FirecrawlResponse = ScrapeResponse | ErrorResponse;

export class FirecrawlService {
  private static API_KEY_STORAGE_KEY = 'firecrawl_api_key';
  private static firecrawlApp: FirecrawlApp | null = null;

  static saveApiKey(apiKey: string): void {
    localStorage.setItem(this.API_KEY_STORAGE_KEY, apiKey);
    this.firecrawlApp = new FirecrawlApp({ apiKey });
    console.log('API key saved successfully');
  }

  static getApiKey(): string | null {
    return localStorage.getItem(this.API_KEY_STORAGE_KEY);
  }

  static async testApiKey(apiKey: string): Promise<boolean> {
    try {
      console.log('Testing API key with Firecrawl API');
      this.firecrawlApp = new FirecrawlApp({ apiKey });
      // A simple test scrape to verify the API key
      const testResponse = await this.firecrawlApp.scrapeUrl('https://example.com');
      return testResponse.success;
    } catch (error) {
      console.error('Error testing API key:', error);
      return false;
    }
  }

  static async scrapeWebsite(url: string): Promise<{ success: boolean; error?: string; data?: any }> {
    const apiKey = this.getApiKey();
    if (!apiKey) {
      return { success: false, error: 'API key not found' };
    }

    try {
      console.log('Making scrape request to Firecrawl API');
      if (!this.firecrawlApp) {
        this.firecrawlApp = new FirecrawlApp({ apiKey });
      }

      const scrapeResponse = await this.firecrawlApp.scrapeUrl(url, {
        formats: ['markdown', 'html'],
      }) as FirecrawlResponse;

      if (!scrapeResponse.success) {
        console.error('Scrape failed:', (scrapeResponse as ErrorResponse).error);
        return { 
          success: false, 
          error: (scrapeResponse as ErrorResponse).error || 'Failed to scrape website' 
        };
      }

      console.log('Scrape successful:', scrapeResponse);
      return { 
        success: true,
        data: scrapeResponse.data 
      };
    } catch (error) {
      console.error('Error during scrape:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to connect to Firecrawl API' 
      };
    }
  }

  static parseJihikenNews(markdown: string): Array<{
    title: string;
    excerpt: string;
    date: string;
    category: string;
    imageUrl?: string;
    url?: string;
  }> {
    const articles: Array<{
      title: string;
      excerpt: string;
      date: string;
      category: string;
      imageUrl?: string;
      url?: string;
    }> = [];

    // Parse the markdown content to extract news articles
    const lines = markdown.split('\n');
    let currentArticle: any = {};
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      
      // Look for date patterns like "2025.07.23"
      const dateMatch = line.match(/(\d{4}\.\d{2}\.\d{2})/);
      if (dateMatch) {
        if (currentArticle.title) {
          articles.push(currentArticle);
        }
        currentArticle = {
          date: dateMatch[1],
          category: 'ニュース'
        };
        
        // Extract title from the same line or next lines
        const titleMatch = line.match(/\d{4}\.\d{2}\.\d{2}ニュース(.+?)(?:\d{4}年|\n|$)/);
        if (titleMatch) {
          currentArticle.title = titleMatch[1].trim();
        }
      }
      
      // Look for image URLs
      const imageMatch = line.match(/!\[.*?\]\((.*?)\)/);
      if (imageMatch && currentArticle.date) {
        currentArticle.imageUrl = imageMatch[1];
      }
      
      // Look for article URLs
      const urlMatch = line.match(/\]\((https:\/\/jihiken\.jp\/news\/.*?)\)/);
      if (urlMatch && currentArticle.date) {
        currentArticle.url = urlMatch[1];
      }
      
      // Extract excerpt (text after title)
      if (currentArticle.title && !currentArticle.excerpt && line.length > 20 && !line.includes('http')) {
        currentArticle.excerpt = line.trim().substring(0, 150) + '...';
      }
    }
    
    // Add the last article
    if (currentArticle.title) {
      articles.push(currentArticle);
    }
    
    return articles.filter(article => article.title && article.title.length > 3);
  }
}