import { Card, CardContent } from "@/components/ui/card";
// import { Progress } from "@/components/ui/progress";
import { Heart } from "lucide-react";
// import { useEffect, useState } from "react";
import { Link } from "react-router";
import memoriesIcon from '@/assets/images/memories.png';
import calendarIcon from '@/assets/images/calendar.png';
import puzzleIcon from '@/assets/images/puzzle.png';
import messageIcon from '@/assets/images/message.png';

const Selecter = () => {
  // const [progress, setProgress] = useState(0);
  // const [isLoaded, setIsLoaded] = useState(false);

  const menuItems = [
    {
      title: 'Our Memories',
      description: 'Every precious moment with you ❤️',
      icon: memoriesIcon,
      path: '/moments',
    },
    {
      title: 'Love Calendar',
      description: 'Counting days of our love story 💕',
      icon: calendarIcon,
      path: '/calendar',
    },
    {
      title: 'Love Puzzle',
      description: 'Pieces of our hearts combined 💝',
      icon: puzzleIcon,
      path: '/puzzle',
    },
    {
      title: 'Love Notes',
      description: 'Sweet messages just for you 💌',
      icon: messageIcon,
      path: '/message',
    },
  ];

  // useEffect(() => {
  //   const timer = setInterval(() => {
  //     setProgress(prev => {
  //       if (prev >= 100) {
  //         clearInterval(timer);
  //         setTimeout(() => {
  //           setIsLoaded(true);
  //         }, 500);
  //         return 100;
  //       }
  //       return prev + 0.8;
  //     });
  //   }, 80);
  //   return () => clearInterval(timer);
  // }, []);

  // if (!isLoaded) {
  //   return <div className="min-h-screen relative overflow-hidden">
        
  //     <div className="container mx-auto px-4 relative z-10">
  //       <div className="flex flex-col items-center justify-center min-h-screen text-center space-y-8">
  //         <div className="space-y-6 max-w-md w-full">
  //           <h1 className="text-3xl font-bold text-primary mb-8">
  //             Loading Love Menu...
  //           </h1>
            
  //           <div className="space-y-4">
  //             <Progress value={progress} className="w-full h-3" />
  //             <p className="text-xl text-primary font-semibold">
  //               {Math.round(progress)}%
  //             </p>
  //           </div>
  //         </div>
  //       </div>
  //     </div>

  //   </div>;
  // }

  return (
    <div className="container mx-auto relative z-10">
      <div className="flex flex-col items-center justify-center min-h-screen py-16 sm:py-24 px-4 space-y-12">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl lg:text-6xl font-delius font-bold text-primary mb-8">
            Menu of Our Love
          </h1>
          <div className="flex items-center justify-center gap-2 text-xl text-muted-foreground">
            <Heart className="h-5 w-5 text-primary" />
            <span className="font-delius text-primary/80">Together Forever</span>
            <Heart className="h-5 w-5 text-primary" />
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
          {menuItems.map((item, index) => (
            <Link key={index} to={item.path} className="group">
              <Card className="glass border-2 border-primary/20 hover:border-primary/40 transition-all duration-500 hover:scale-105 hover:shadow-lg">
                <CardContent className="p-2 text-center space-y-2">
                  {/* Icon */}
                  <div className="flex justify-center">
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="w-24 h-24 object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-2xl font-delius font-bold text-primary">
                    {item.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="font-delius text-primary/80 text-lg">
                    {item.description}
                  </p>
                  
                  {/* Heart Icon */}
                  <div className="flex justify-center">
                    <Heart className="h-6 w-6 text-primary/60 group-hover:text-primary transition-colors duration-300" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Selecter