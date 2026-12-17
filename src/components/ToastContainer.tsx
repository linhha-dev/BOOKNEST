import { ToastMessage } from '../types';

interface ToastContainerProps {
  toasts: ToastMessage[];
}

export function ToastContainer({ toasts }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm"
      role="status"
      aria-live="polite"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`px-4 py-3 text-xs sm:text-sm font-medium rounded-xl shadow-lg border transition-all ${
            t.type === 'error'
              ? 'bg-red-700 text-white border-red-800'
              : t.type === 'success'
              ? 'bg-[#3B2313] text-[#FAF6F0] border-[#5C3A21]'
              : 'bg-white text-[#2A180D] border-[#D6C2AE]'
          }`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
