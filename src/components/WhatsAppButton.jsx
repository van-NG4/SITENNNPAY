import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../lib/format';

export default function WhatsAppButton({ phone, companyName }) {
  const url = buildWhatsAppUrl(
    phone,
    `Bonjour ${companyName || 'NNN PAY'}, je souhaite obtenir des informations sur vos services numériques.`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Contacter NNN PAY sur WhatsApp Business"
      title="Discuter sur WhatsApp Business"
    >
      <MessageCircle size={22} />
      <span>WhatsApp</span>
    </a>
  );
}
