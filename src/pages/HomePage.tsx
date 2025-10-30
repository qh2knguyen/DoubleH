import { Button } from "@/components/ui/button"
import HeartRain from "../components/HeartRain"
import { Link } from "react-router"
import heartIcon from '@/assets/images/heart.png';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 to-purple-50 dark:from-gray-900 dark:to-purple-900 overflow-hidden">
      <HeartRain />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center justify-center min-h-screen text-center space-y-8">
          {/* Main Heart Icon */}
          <div className="mb-8 animate-pulse">
            <img src={heartIcon} alt="heart" className="w-32 h-32 mx-auto" />
          </div>
          
          {/* Title and Subtitle */}
          <div className="space-y-4">
            <h1 className="text-5xl lg:text-9xl font-medium text-rose-400 drop-shadow-lg font-lucy">
              Hello Sweetie
            </h1>
            <p className="text-xl lg:text-2xl text-muted-foreground">
              Special gift for you
            </p>
          </div>

          {/* Start Button */}
          <Link to="/password">
            <Button
              size="lg"
              className="px-12 py-6 text-lg font-semibold rounded-full bg-white hover:bg-white/90 text-pink-400 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-1 border-transparent hover:border-pink-700"
            >
              Start
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HomePage