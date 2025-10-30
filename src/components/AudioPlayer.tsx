import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Play, Pause, Volume2, VolumeX, ChevronLeft, Music } from 'lucide-react';
import { cn } from '@/lib/utils';

export const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const handleSeek = (value: number[]) => {
    if (audioRef.current) {
      const newTime = (value[0] / 100) * duration;
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className={cn("fixed bottom-6 left-6 glass rounded-full px-2 py-2 z-20 transition-all duration-500 ease-out h-14 flex items-center justify-center min-w-[3.5rem]", isExpanded ? "gap-3 w-auto": "")}>
      <div className={`flex items-center gap-3 overflow-hidden transition-all duration-500 ease-out ${
        isExpanded ? 'max-w-80 opacity-100 animate-fade-in' : 'max-w-0 opacity-0'
      }`}>
        <Button
          variant="ghost"
          size="sm"
          onClick={togglePlayPause}
          className="h-8 w-8 rounded-full bg-primary/20 hover:bg-primary/30 transition-all duration-300 hover-scale flex-shrink-0"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4 transition-transform duration-200" />
          ) : (
            <Play className="h-4 w-4 transition-transform duration-200" />
          )}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleMute}
          className="h-8 w-8 rounded-full transition-all duration-300 hover-scale flex-shrink-0"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4 text-primary/70 transition-transform duration-200" />
          ) : (
            <Volume2 className="h-4 w-4 text-primary/70 transition-transform duration-200" />
          )}
        </Button>
        <div className="text-sm font-medium animate-fade-in flex-shrink-0">
          <div className="text-primary transition-colors duration-300">Love Music</div>
          <div className="text-muted-foreground text-xs transition-colors duration-300">
            {formatTime(currentTime)}/{formatTime(duration)}
          </div>
        </div>
        <div className="w-20 animate-scale-in flex-shrink-0">
          <Slider
            value={[progressPercentage]}
            onValueChange={handleSeek}
            max={100}
            step={0.1}
            className="cursor-pointer transition-all duration-300"
          />
        </div>
        <div className="text-xs text-muted-foreground animate-fade-in transition-transform duration-300 flex-shrink-0">🎵</div>
      </div>
      
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleExpanded}
        className="h-8 w-8 rounded-full bg-primary/20 hover:bg-primary/30 transition-all duration-300 hover-scale flex-shrink-0"
      >
        {isExpanded ? (
          <ChevronLeft className="h-4 w-4 text-primary/70 transition-transform duration-300 rotate-0" />
        ) : (
          <Music className="h-4 w-4 text-primary/70 transition-transform duration-300 rotate-0" />
        )}
      </Button>
      
      <audio 
        ref={audioRef}
        src="/love-background-music.mp3"
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        loop
      />
    </div>
  );
};