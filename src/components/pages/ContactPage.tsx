import React, { useEffect } from 'react';
import { CTASection } from '../CTASection';
import { Language } from '../../types';

interface ContactPageProps {
  lang: Language;
  onOpenInquiry?: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ lang, onOpenInquiry }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="monix-aurora-canvas pt-10 sm:pt-16 min-h-[80vh] flex items-center">
      <CTASection lang={lang} onOpenInquiry={onOpenInquiry} />
    </div>
  );
};
