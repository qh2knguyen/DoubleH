import { cn } from "@/lib/utils";
import { useState } from "react";

interface LetterPopupProps {
  name?: string,
  message?: string,
  setFalseExpand: () => void,
}

const LetterPopup = ({
  name,
  message,
  setFalseExpand
}: LetterPopupProps) => {
  const [isClose, setIsClose] = useState(false);

  const handleClose = () => {
    setIsClose(true);
    setFalseExpand();
  }
  
  return (
    <div className={cn("popup-overlay", isClose ? "fade-out" : "fade-in")}>
      <div className={cn("popup-letter", isClose ? "slide-out" : "slide-in")}>
        <div className="popup-content font-delius">
          <h1 className="font-semibold text-black">Dear {name}</h1>
          <p>
            {message}
          </p>
        </div>
        <button className="close-button" onClick={handleClose}>
          ×
        </button>
      </div>
    </div>
  )
}

export default LetterPopup