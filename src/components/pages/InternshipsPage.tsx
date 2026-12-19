import React from 'react';
import { Language } from '../../types';
import { InternshipsDeepDive } from '../InternshipsDeepDive';

interface InternshipsPageProps {
  lang: Language;
  onOpenInquiryWithProgram: (program: string) => void;
  onSelectCategoryDetail: (catTitle: string, serviceType: 'internship') => void;
}

export const InternshipsPage: React.FC<InternshipsPageProps> = ({
  lang,
  onOpenInquiryWithProgram,
  onSelectCategoryDetail,
}) => {
  return (
    <div className="monix-aurora-canvas text-[#F0F6FC] min-h-screen pt-8 sm:pt-12">
      <InternshipsDeepDive
        lang={lang}
        onOpenInquiryWithProgram={onOpenInquiryWithProgram}
        onSelectCategoryDetail={onSelectCategoryDetail}
      />
    </div>
  );
};

export default InternshipsPage;
