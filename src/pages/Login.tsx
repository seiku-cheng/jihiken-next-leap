import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Mail, Lock, Eye, EyeOff, ArrowLeft } from "lucide-react";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await login(email, password);
      navigate("/");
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <Button
          variant="ghost"
          className="mb-6 text-gray-600 hover:text-gray-800"
          onClick={() => navigate("/")}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          ホームに戻る
        </Button>

        <Card className="shadow-xl border-0">
          <CardHeader className="text-center pb-6">
            <div className="mb-4">
              <div 
                className="text-3xl font-bold text-blue-600 cursor-pointer hover:opacity-80 transition-opacity"
                onClick={() => navigate('/')}
              >
                自費研.jp
              </div>
              <p className="text-sm text-gray-600 mt-2">
                医療専門家のための情報プラットフォーム
              </p>
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">
              ログイン
            </CardTitle>
            <p className="text-gray-600 text-sm">
              アカウントにサインインして限定コンテンツにアクセス
            </p>
          </CardHeader>

          <CardContent className="space-y-6">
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
                <Link to="/forgot-password" className="text-blue-600 hover:text-blue-800">
                  パスワードを忘れた方
                </Link>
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
              <Link to="/register" className="text-blue-600 hover:text-blue-800 font-medium">
                新規登録
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Benefits Section */}
        <Card className="mt-6 border-0 shadow-lg bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <CardContent className="p-6">
            <h3 className="font-bold text-lg mb-3">会員特典</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li>• 限定記事とプレミアムコンテンツの閲覧</li>
              <li>• セミナー・イベントの優待価格</li>
              <li>• 専門家への質問機能</li>
              <li>• 月刊レポートとトレンド分析</li>
              <li>• コミュニティへの参加</li>
            </ul>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>
            ログインすることで、
            <Link to="/terms" className="text-blue-600 hover:text-blue-800">利用規約</Link>
            と
            <Link to="/privacy" className="text-blue-600 hover:text-blue-800">プライバシーポリシー</Link>
            に同意したものとみなされます。
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;