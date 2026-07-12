import { useRef, useState } from 'react';
import { DayPicker } from 'react-day-picker';
import { CalendarDays } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useClickOutside } from '@/hooks/useClickOutside';
import 'react-day-picker/style.css';

interface Props {
  value: Date | undefined;
  onChange: (date: Date | undefined) => void;
  error?: string;
}

export default function DateField({ value, onChange, error }: Props) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useClickOutside(containerRef, () => setOpen(false));

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`input flex items-center justify-between text-left ${error ? 'input-error' : ''}`}
      >
        <span className={value ? 'text-charcoal' : 'text-charcoal/40'}>
          {value
            ? value.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'long', day: 'numeric' })
            : 'Select event date'}
        </span>
        <CalendarDays className="h-4 w-4 text-charcoal/40 shrink-0" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="absolute z-30 mt-2 bg-white rounded-2xl shadow-xl border border-cream-dark p-3"
          >
            <DayPicker
              mode="single"
              selected={value}
              onSelect={(date) => {
                onChange(date);
                setOpen(false);
              }}
              disabled={{ before: tomorrow }}
              defaultMonth={value ?? tomorrow}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
