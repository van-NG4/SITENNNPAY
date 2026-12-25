import React from 'react';
import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';

export default function Toast({ toasts }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="toast">
          {t.type === 'success' && <CheckCircle2 size={18} color="#4ADE80" />}
          {t.type === 'warning' && <AlertTriangle size={18} color="#F5E29B" />}
          {(!t.type || t.type === 'info') && <Info size={18} color="#D4AF37" />}
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}
