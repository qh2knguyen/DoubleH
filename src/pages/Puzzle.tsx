import { useState, useEffect } from 'react';
import { AudioPlayer } from '@/components/AudioPlayer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { ChevronLeft, Heart } from 'lucide-react';
import { useNavigate } from 'react-router';
import HeartRain from '@/components/HeartRain';

interface MemoryCard {
  id: number;
  image: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const Puzzle = () => {
  const navigate = useNavigate();
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [showCompletionModal, setShowCompletionModal] = useState(false);

  // Create memory cards with pairs
  const cardImages = [
    'https://images.unsplash.com/photo-1664414221642-368b22c14de5?w=800&q=80', 
    'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=800&q=80', 
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', 
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80', 
    'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?w=800&q=80', 
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80'
  ];
  const totalPairs = 6;

  // Initialize game
  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    // Create pairs of cards
    const gameCards: MemoryCard[] = [];
    cardImages.forEach((image, index) => {
      // Add two cards for each image (pair)
      gameCards.push({
        id: index * 2,
        image,
        isFlipped: false,
        isMatched: false
      }, {
        id: index * 2 + 1,
        image,
        isFlipped: false,
        isMatched: false
      });
    });

    // Shuffle cards
    const shuffledCards = gameCards.sort(() => Math.random() - 0.5);
    setCards(shuffledCards);
  };

  const handleCardClick = (cardId: number) => {
    if (flippedCards.length === 2) return;
    const card = cards.find(c => c.id === cardId);
    if (!card || card.isFlipped || card.isMatched) return;
    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    // Update card state
    setCards(prev => prev.map(c => c.id === cardId ? {
      ...c,
      isFlipped: true
    } : c));

    // Check for match when two cards are flipped
    if (newFlippedCards.length === 2) {
      const [firstId, secondId] = newFlippedCards;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);
      if (firstCard && secondCard && firstCard.image === secondCard.image) {
        // Match found
        setTimeout(() => {
          setCards(prev => prev.map(c => newFlippedCards.includes(c.id) ? {
            ...c,
            isMatched: true
          } : c));
          setMatchedPairs(prev => {
            const newCount = prev + 1;
            if (newCount === totalPairs) {
              setTimeout(() => setShowCompletionModal(true), 800);
            }
            return newCount;
          });
          setFlippedCards([]);
        }, 1000);
      } else {
        // No match
        setTimeout(() => {
          setCards(prev => prev.map(c => newFlippedCards.includes(c.id) ? {
            ...c,
            isFlipped: false
          } : c));
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <>
      
    
      <div className="min-h-screen relative overflow-hidden flex items-center justify-center px-[20px] py-[40px] bg-background">
        <HeartRain />
        <Button onClick={() => navigate('/selecter')} className="fixed top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/30 backdrop-blur-sm hover:bg-white/40 transition-all duration-300 text-rose-600 font-medium shadow-lg group text-sm sm:text-base z-50">
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:-translate-x-1" />
          Back
        </Button>
        <div className="container mx-auto px-4 py-8 relative z-10 bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl border border-pink-200/50 max-w-[800px]">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-delius font-bold text-primary mb-4">
                Memory For You
              </h1>
              <p className="flex items-center justify-center gap-4">
                <Heart className='w-6 h-6 text-rose-400 animate-pulse' fill='currentColor'/> 
                <span className='mx-2 font-delius text-primary/80 text-lg'>
                  Match the pictures to find what's hidden! 
                </span>
                <Heart className='w-6 h-6 text-rose-400 animate-pulse' fill='currentColor'/>
              </p>
            </div>
            
            <Card className="p-2 md:p-8 glass max-w-[400px] mx-auto">
              {/* Memory Card Grid */}
              <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto">
                {cards.map(card => (
                  <div 
                    key={card.id}
                    className={`flip-card aspect-square h-[90px] md:h-24 cursor-pointer ${card.isFlipped || card.isMatched ? 'flipped' : ''}`}
                    onClick={() => handleCardClick(card.id)}
                  >
                    <div className="flip-card-inner">
                      {/* Front face (question mark) */}
                      <div className="flip-card-front bg-pink-50 border-2 border-dashed border-pink-400 rounded-lg hover:border-pink-500 transition-colors duration-300">
                        <span className="text-3xl text-pink-400 font-bold">?</span>
                      </div>
                      {/* Back face (image) */}
                      <div className="flip-card-back bg-pink-50 border-2 border-solid border-pink-400 rounded-lg">
                        <img 
                          src={card.image} 
                          alt="Memory card" 
                          className="w-full h-full object-cover rounded-md" 
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Game Complete - Hidden since we show modal instead */}
              {matchedPairs === totalPairs}
            </Card>
          </div>
        </div>

        {/* Completion Modal */}
        <Dialog open={showCompletionModal} onOpenChange={setShowCompletionModal}>
          <DialogContent className="max-w-sm mx-auto bg-card/95 backdrop-blur-sm border-primary/20">
            <div className="text-center py-6 px-4">
              <div className="mb-6">
                <Heart className="w-16 h-16 mx-auto text-red-500 fill-red-500" />
              </div>
              
              <h2 className="text-2xl font-bold text-primary mb-3">
                เธอเก่งที่สุดเลย
              </h2>
              
              <p className="text-lg text-primary/80 mb-8">
                รางวัลคือใจฉัน 10 ที {">"}&lt;
              </p>
              
              <Button onClick={() => setShowCompletionModal(false)} className="w-full bg-red-500 hover:bg-red-600 text-white rounded-full py-3 text-lg font-medium">
                Close
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <AudioPlayer />
      </div>
    </>
  );
};

export default Puzzle;