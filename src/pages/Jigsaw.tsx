import { useState, useEffect } from 'react';
import { AudioPlayer } from '@/components/AudioPlayer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { ChevronLeft, Heart } from 'lucide-react';
import { useNavigate } from 'react-router';
import couplePhoto from '@/assets/images/couple-login.jpg';
import HeartRain from '@/components/HeartRain';

interface PuzzlePiece {
  id: number;
  currentPosition: number;
  correctPosition: number;
  isDragging: boolean;
}

const Jigsaw = () => {
  const navigate = useNavigate();
  const [pieces, setPieces] = useState<PuzzlePiece[]>([]);
  const [draggedPiece, setDraggedPiece] = useState<number | null>(null);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const gridSize = 3; // 3x3 puzzle
  const totalPieces = gridSize * gridSize;

  // Loading progress
  useEffect(() => {
    initializePuzzle();
  }, []);

  const initializePuzzle = () => {
    // Create pieces with shuffled positions
    const puzzlePieces: PuzzlePiece[] = [];
    const positions = Array.from({ length: totalPieces }, (_, i) => i);
    
    // Shuffle positions
    for (let i = positions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [positions[i], positions[j]] = [positions[j], positions[i]];
    }

    for (let i = 0; i < totalPieces; i++) {
      puzzlePieces.push({
        id: i,
        currentPosition: positions[i],
        correctPosition: i,
        isDragging: false
      });
    }

    setPieces(puzzlePieces);
  };

  const handleDragStart = (pieceId: number) => {
    // Check if piece is in correct position - if so, don't allow dragging
    const piece = pieces.find(p => p.id === pieceId);
    if (piece && piece.currentPosition === piece.correctPosition) {
      return;
    }

    setDraggedPiece(pieceId);
    setPieces(prev => prev.map(p => 
      p.id === pieceId ? { ...p, isDragging: true } : p
    ));
  };

  const handleDragEnd = () => {
    setDraggedPiece(null);
    setPieces(prev => prev.map(p => ({ ...p, isDragging: false })));
  };

  const handleDrop = (targetPosition: number) => {
    if (draggedPiece === null) return;

    setPieces(prev => {
      const newPieces = [...prev];
      const draggedIndex = newPieces.findIndex(p => p.id === draggedPiece);
      const targetIndex = newPieces.findIndex(p => p.currentPosition === targetPosition);

      // Don't allow swapping if target piece is in correct position
      if (targetIndex !== -1 && newPieces[targetIndex].currentPosition === newPieces[targetIndex].correctPosition) {
        return prev;
      }

      if (draggedIndex !== -1 && targetIndex !== -1) {
        // Swap positions
        const temp = newPieces[draggedIndex].currentPosition;
        newPieces[draggedIndex].currentPosition = newPieces[targetIndex].currentPosition;
        newPieces[targetIndex].currentPosition = temp;
      }

      // Check if puzzle is complete
      const isComplete = newPieces.every(p => p.currentPosition === p.correctPosition);
      if (isComplete) {
        setTimeout(() => setShowCompletionModal(true), 500);
      }

      return newPieces;
    });
  };

  const getPieceAtPosition = (position: number) => {
    return pieces.find(p => p.currentPosition === position);
  };

  const resetPuzzle = () => {
    setShowCompletionModal(false);
    initializePuzzle();
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <HeartRain />
      <Button
        onClick={() => navigate("/selecter")}
        className="fixed top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/30 backdrop-blur-sm hover:bg-white/40 transition-all duration-300 text-rose-600 font-medium shadow-lg group text-sm sm:text-base z-50"
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:-translate-x-1" />
        Back
      </Button>
      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-primary mb-4">
              Complete the Jigsaw to Receive Love!
            </h1>
            <p className="text-lg text-primary/80">
              💕 Find the love hidden in the jigsaw puzzle 💕
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Puzzle Grid */}
            <Card className="p-6 glass">
              <div 
                className="w-full grid grid-cols-3 gap-1 aspect-square max-w-md mx-auto bg-pink-100/50 p-2"
                onDragOver={(e) => e.preventDefault()}
              >
                {Array.from({ length: totalPieces }).map((_, position) => {
                  const piece = getPieceAtPosition(position);
                  if (!piece) return null;

                  const row = Math.floor(piece.correctPosition / gridSize);
                  const col = piece.correctPosition % gridSize;
                  const isCorrect = piece.currentPosition === piece.correctPosition;

                  return (
                    <div
                      key={position}
                      className={`relative aspect-square overflow-hidden transition-all ${
                        piece.isDragging ? 'opacity-50 scale-95' : ''
                      } ${isCorrect ? 'ring-2 ring-green-400 cursor-not-allowed' : 'hover:ring-2 hover:ring-pink-400 cursor-move'}`}
                      draggable={!isCorrect}
                      onDragStart={() => handleDragStart(piece.id)}
                      onDragEnd={handleDragEnd}
                      onDrop={(e) => {
                        e.preventDefault();
                        handleDrop(position);
                      }}
                    >
                      <div
                        className="w-full h-full bg-cover bg-no-repeat"
                        style={{
                          backgroundImage: `url(${couplePhoto})`,
                          backgroundPosition: `${col * 50}% ${row * 50}%`,
                          backgroundSize: `${gridSize * 100}%`,
                        }}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex justify-center gap-4">
                <Button 
                  onClick={() => setShowHint(!showHint)} 
                  variant="outline"
                  className="text-primary border-primary hover:bg-primary/10"
                >
                  {showHint ? 'Hide Hint' : 'Show Hint'}
                </Button>
                <Button 
                  onClick={resetPuzzle}
                  variant="outline"
                  className="text-primary border-primary hover:bg-primary/10"
                >
                  Reset Puzzle
                </Button>
              </div>
            </Card>

            {/* Reference Image */}
            <Card className="p-6 glass">
              <div className="relative">
                <Heart className="absolute -top-4 -right-4 w-12 h-12 text-red-500 fill-red-500" />
                <img 
                  src={couplePhoto} 
                  alt="Reference" 
                  className={`w-full rounded-lg transition-all ${showHint ? 'opacity-100' : 'opacity-30 blur-md'}`}
                />
                {!showHint && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p className="text-primary/60 text-sm text-center px-4">
                      Click "Show Hint" to see the reference image
                    </p>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Completion Modal */}
      <Dialog open={showCompletionModal} onOpenChange={setShowCompletionModal}>
        <DialogContent className="max-w-sm mx-auto bg-card/95 backdrop-blur-sm border-primary/20">
          <div className="text-center py-6 px-4">
            <div className="mb-6">
              <Heart className="w-16 h-16 mx-auto text-red-500 fill-red-500 animate-pulse" />
            </div>
            
            <h2 className="text-2xl font-bold text-primary mb-3">
              Amazing! 🎉
            </h2>
            
            <p className="text-lg text-primary/80 mb-8">
              You completed the puzzle! Your reward is all my love! ❤️
            </p>
            
            <div className="flex gap-3">
              <Button 
                onClick={resetPuzzle} 
                variant="outline"
                className="flex-1 border-primary text-primary hover:bg-primary/10"
              >
                Play Again
              </Button>
              <Button 
                onClick={() => navigate('/selecter')} 
                className="flex-1 bg-red-500 hover:bg-red-600 text-white"
              >
                Back to Menu
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <AudioPlayer />
    </div>
  );
};

export default Jigsaw;
