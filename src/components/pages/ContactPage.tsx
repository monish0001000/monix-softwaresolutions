import React, { useEffect } from 'react';
import { ContactTerminal } from '../ContactTerminal';
import { Language } from '../../types';

interface ContactPageProps {
  lang: Language;
}

export const ContactPage: React.FC<ContactPageProps> = ({ lang }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="monix-aurora-canvas pt-10 sm:pt-14 min-h-screen">
      <ContactTerminal lang={lang} />
    </div>
  );
};
