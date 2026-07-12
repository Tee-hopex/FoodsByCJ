import { Check } from 'lucide-react';

interface Props {
  steps: string[];
  currentStep: number;
}

export default function StepIndicator({ steps, currentStep }: Props) {
  return (
    <div className="flex items-center justify-between mb-10">
      {steps.map((label, i) => {
        const isDone = i < currentStep;
        const isActive = i === currentStep;
        return (
          <div key={label} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-2">
              <div
                className={`h-9 w-9 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                  isDone
                    ? 'bg-ember text-cream'
                    : isActive
                    ? 'bg-ember/10 text-ember border-2 border-ember'
                    : 'bg-white text-charcoal/30 border-2 border-cream-dark'
                }`}
              >
                {isDone ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              <span
                className={`text-[11px] font-medium hidden sm:block ${
                  isActive ? 'text-ember' : isDone ? 'text-charcoal/70' : 'text-charcoal/30'
                }`}
              >
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`flex-1 h-0.5 mx-2 mb-5 sm:mb-6 ${isDone ? 'bg-ember' : 'bg-cream-dark'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
