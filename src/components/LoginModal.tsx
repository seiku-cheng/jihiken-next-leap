import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToRegister: () => void;
}

const LoginModal = ({ isOpen, onClose, onSwitchToRegister }: LoginModalProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, isLoading } = useAuth();

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await login(email, password);
      onClose();
      setEmail("");
      setPassword("");
    } catch (error) {
      alert("ログインに失敗しました");
    }
  };

  const handleGoogleLogin = () => {
    alert("Google ログイン機能は準備中です");
  };

  const handleFacebookLogin = () => {
    alert("Facebook ログイン機能は準備中です");
  };

  const handleTwitterLogin = () => {
    alert("Twitter ログイン機能は準備中です");
  };

  const handleSwitchToRegister = () => {
    setEmail("");
    setPassword("");
    onSwitchToRegister();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center pb-6">
          <div className="mb-4">
            <div className="text-3xl font-bold text-blue-600 mb-2">自費研.jp</div>
            <p className="text-sm text-gray-600">
              医療専門家のための情報プラットフォーム
            </p>
          </div>
          <DialogTitle className="text-2xl font-bold text-gray-900">
            ログイン
          </DialogTitle>
          <p className="text-gray-600 text-sm">
            アカウントにサインインして限定コンテンツにアクセス
          </p>
        </DialogHeader>

        <div className="space-y-6">
          {/* Social Login Buttons */}
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full h-12 text-gray-700 border-gray-300 hover:bg-gray-50"
              onClick={handleGoogleLogin}
            >
              <img
                src="https://developers.google.com/identity/images/g-logo.png"
                alt="Google"
                className="w-5 h-5 mr-3"
              />
              Google でログイン
            </Button>

            <Button
              variant="outline"
              className="w-full h-12 text-gray-700 border-gray-300 hover:bg-gray-50"
              onClick={handleFacebookLogin}
            >
              <div className="w-5 h-5 mr-3 bg-blue-600 rounded flex items-center justify-center">
                <span className="text-white text-xs font-bold">f</span>
              </div>
              Facebook でログイン
            </Button>

            <Button
              variant="outline"
              className="w-full h-12 text-gray-700 border-gray-300 hover:bg-gray-50"
              onClick={handleTwitterLogin}
            >
              <div className="w-5 h-5 mr-3 bg-sky-500 rounded flex items-center justify-center">
                <span className="text-white text-xs font-bold">T</span>
              </div>
              Twitter でログイン
            </Button>
          </div>

          <div className="relative">
            <Separator />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="bg-white px-4 text-sm text-gray-500">または</span>
            </div>
          </div>

          {/* Email Login Form */}
          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                メールアドレス
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-12"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                パスワード
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="パスワードを入力"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 h-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                ログイン状態を保持
              </label>
              <button type="button" className="text-blue-600 hover:text-blue-800">
                パスワードを忘れた方
              </button>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-medium"
              disabled={isLoading}
            >
              {isLoading ? "ログイン中..." : "ログイン"}
            </Button>
          </form>

          <div className="text-center text-sm text-gray-600">
            アカウントをお持ちでない方は{" "}
            <button 
              onClick={handleSwitchToRegister}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              新規登録
            </button>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mt-6 p-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg">
          <h3 className="font-bold text-sm mb-2">会員特典</h3>
          <ul className="space-y-1 text-xs opacity-90">
            <li>• 限定記事とプレミアムコンテンツの閲覧</li>
            <li>• セミナー・イベントの優待価格</li>
            <li>• 専門家への質問機能</li>
            <li>• 月刊レポートとトレンド分析</li>
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LoginModal;