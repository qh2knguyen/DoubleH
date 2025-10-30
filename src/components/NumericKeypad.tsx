import { Button } from '@/components/ui/button';
import { Delete } from 'lucide-react';

interface NumericKeypadProps {
  onNumberClick: (number: string) => void;
  onBackspace: () => void;
}

export const NumericKeypad = ({ onNumberClick, onBackspace }: NumericKeypadProps) => {
  const numbers = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['*', '0', '⌫']
  ];

  return (
    <div className="grid grid-cols-3 gap-4 w-full max-w-xs">
      {numbers.flat().map((item, index) => (
        <Button
          key={index}
          variant="secondary"
          className="h-10 sm:h-14 w-full rounded-xl font-semibold text-lg sm:text-xl  bg-pink-50 hover:bg-pink-100 text-gray-800 active:bg-pink-200 transition-all duration-200 transform hover:scale-105 shadow-sm hover:shadow-md"
          onClick={() => {
            if (item === '⌫') {
              onBackspace();
            } else {
              onNumberClick(item);
            }
          }}
        >
          {item === '⌫' ? <Delete className="mx-auto w-5 h-5 sm:w-6 sm:h-6" /> : item}
        </Button>
      ))}
    </div>
  );
};