import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router";
import "../message.css";
import { useState } from "react";
import LetterPopup from "@/components/LetterPopup";
import { cn } from "@/lib/utils";

const Message = () => {
  const navigate = useNavigate();
  const [isFlapOpen, setIsFlapOpen] = useState(false);
  const [isExpand, setIsExpand] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <div className="flex items-center justify-center min-h-screen relative">
        <Button
          onClick={() => navigate("/selecter")}
          className="fixed top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/30 backdrop-blur-sm hover:bg-white/40 transition-all duration-300 text-rose-600 font-medium shadow-lg group text-sm sm:text-base z-50"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:-translate-x-1" />
          Back
        </Button>
        <div className={cn("envelope-wrapper", isFlapOpen ? "flap" : "")}>
          <div className="envelope">
            <div className="letter" onClick={() => setIsExpand(true)}>
              <div className="text font-delius">
                <strong>Dear Programmers,</strong>
                <p>
                  I hope you are having a good day today! Just know that I
                  commend all of you, and your work as programmers is greatly
                  appreciated!
                </p>
                <p className="sincerely">Sincerely, Dwyane &lt;3</p>
              </div>
            </div>
          </div>
          <div
            className="heart"
            onClick={() => setIsFlapOpen(!isFlapOpen)}
          ></div>
          {isExpand && (
            <LetterPopup
              name="Lisa"
              message="I hope you are having a good day today! Just know that I
                  commend all of you, and your work as programmers is greatly
                  appreciated!"
              setFalseExpand={() => setIsExpand(false)}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Message;
