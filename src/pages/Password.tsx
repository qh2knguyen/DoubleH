import couplePhoto from '@/assets/images/couple-login.jpg';
import { NumericKeypad } from '@/components/NumericKeypad';
import { BowArrow, Lock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from "sonner"

const Password = () => {
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const correctPassword = '0502'; // Example password

  const handleNumberClick = (number: string) => {
    if (password.length < 4) {
      setPassword(prev => prev + number);
    }
  };

  const handleBackspace = () => {
    setPassword(prev => prev.slice(0, -1));
  };

  const handleSubmit = () => {
    if (password === correctPassword) {
      toast("Welcome! 💕");
      // Redirect to selecter page after successful login
      setTimeout(() => {
        navigate('/selecter');
      }, 1500);
    } else {
      toast("Try again! 💭");
      setPassword('');
    }
  };

  // Auto-submit when password reaches 4 digits
  useEffect(() => {
    if (password.length === 4) {
      const timer = setTimeout(() => {
        handleSubmit();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [password]);
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 to-purple-50 dark:from-gray-900 dark:to-purple-900 overflow-hidden">
      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 min-h-screen">
          {/* Polaroid Photo */}
          <div className="polaroid" style={{ '--rotation': '-5deg' } as React.CSSProperties}>
            <img
              src={couplePhoto}
              alt="Couple anniversary photo"
              className="w-80 h-60 object-cover rounded-lg"
            />
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <p className="text-foreground font-handwriting text-lg font-pacifico">I Love You &lt;3</p>
            </div>
          </div>

          {/* Password Lock Interface */}
          <div className="flex flex-col items-center space-y-8">
            <div className="flex flex-col items-center space-y-4">
              {/* <img src={bowIcon} alt="bow decoration" className="w-16 h-16" /> */}
              <BowArrow className="h-8 w-8 text-pink-400 animate-bounce" />
              {/* <h1 className="text-3xl font-bold text-foreground">My Lock</h1> */}
              <p className="text-muted-foreground text-lg">Nhập mật khẩu để nhận điều bất ngờ</p>
              <p className="text-muted-foreground text-sm">Gợi ý: Ngày thế giới có thêm một thiên thần 😇</p>
            </div>

            {/* Password Display */}
            <div className="flex items-center gap-3 glass rounded-2xl border-primary px-6 py-4 min-w-[280px]">
              <Lock className="h-5 w-5 text-primary" />
              <div className="flex gap-2 flex-1 justify-center">
                {Array.from({ length: 4 }, (_, i) => (
                  <div
                    key={i}
                    className="w-4 h-4 rounded-full border-2 border-primary flex items-center justify-center"
                  >
                    {password[i] && (
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Numeric Keypad */}
            <NumericKeypad
              onNumberClick={handleNumberClick}
              onBackspace={handleBackspace}
            />

          </div>
        </div>
      </div>
    </div>
  )
}

export default Password