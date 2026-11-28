import { CheckCircle2, Info, AlertCircle } from 'lucide-react';
import { ToastMessage } from '../types/artwork';

interface ToastContainerProps {
  toasts: ToastMessage[];
}

export function ToastContainer({ toasts }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-4 right-4 z-[70] flex max-w-sm flex-col gap-2.5 sm:bottom-6 sm:right-6"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'success'
            ? CheckCircle2
            : toast.type === 'error'
              ? AlertCircle
              : Info;

        const styleClasses =
          toast.type === 'success'
            ? 'border-[#B9D8C7] bg-[#EDF6F1] text-[#234D3A]'
            : toast.type === 'error'
              ? 'border-[#E6C1C5] bg-[#FDF1F2] text-[#8F2F39]'
              : 'border-[#DDD3E4] bg-[#F4F0F7] text-[#4C3B59]';

        return (
          <div
            key={toast.id}
            role="status"
            className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg ${styleClasses}`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{toast.message}</span>
          </div>
        );
      })}
    </div>
  );
}
