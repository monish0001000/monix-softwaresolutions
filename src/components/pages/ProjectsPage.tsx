import React from 'react';
import { CheckCircle2, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { Language } from '../../types';
import { PROJECT_CATEGORIES } from '../../data/content';
import { CyberDomainsSection } from '../CyberDomainsSection';
import { ScrollReveal, StaggerGrid, StaggerItem, SeamlessAuroraBridge } from '../ScrollReveal';

interface ProjectsPageProps {
  lang: Language;
  onOpenInquiryWithProject: (projectCategory: string) => void;
  onSelectCategoryDetail: (catTitle: string, serviceType: 'projects') => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  lang,
  onOpenInquiryWithProject,
  onSelectCategoryDetail,
}) => {
  const deliverables = [
    { title: '100% Tested Source Code', desc: 'Clean, documented, error-free code written in modern frameworks.' },
    { title: 'Project Report Document', desc: 'Complete 50+ page university format report (Word & PDF).' },
    { title: 'Presentation PPT Slides', desc: 'Professional slide deck ready for your final viva presentation.' },
    { title: 'Synopsis & IEEE Abstract', desc: 'Initial project proposal and architecture diagram documentation.' },
    { title: 'Free Remote Setup', desc: 'Live installation and walkthrough on your laptop via AnyDesk / TeamViewer.' },
    { title: 'Viva Voce Prep Sheet', desc: 'Expected viva questions and clear answers to score top grades.' },
  ];

  return (
    <div className="monix-aurora-canvas text-[#F0F6FC] min-h-screen">
      {/* Clean Aurora Hero Banner */}
      <div className="relative pt-16 sm:pt-24 pb-12 sm:pb-16 overflow-hidden">
        <ScrollReveal direction="up" className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <span className="aurora-pill inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Academic &amp; IEEE Engineering</span>
          </span>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Academic &amp; IEEE <span className="aurora-text">Project Domains</span>
          </h1>

          <p className="text-slate-300/85 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Ready-to-present final-year projects with full source code, documentation, IEEE papers, and live mentorship.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <span className="aurora-pill px-4 py-2 rounded-full text-xs font-semibold">
              Student-Friendly Pricing
            </span>
            <span className="px-4 py-2 rounded-full bg-white/[0.05] border border-white/10 text-slate-200 text-xs font-semibold">
              IEEE 2025 / 2026 Topics Included
            </span>
          </div>
        </ScrollReveal>
      </div>

      {/* Deliverables Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <ScrollReveal direction="scale">
          <div className="p-6 sm:p-9 rounded-3xl aurora-card aurora-border-glow">
            <h2 className="text-lg sm:text-2xl font-bold text-white mb-6 text-center flex items-center justify-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#00F2FE]" />
              <span>Included with Every Project</span>
            </h2>
            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {deliverables.map((item, idx) => (
                <StaggerItem key={idx}>
                  <div className="p-5 rounded-2xl bg-[#03050A]/50 border border-white/[0.07] space-y-1.5 h-full">
                    <div className="flex items-center space-x-2 text-cyan-200 font-semibold text-sm">
                      <CheckCircle2 className="w-4 h-4 text-[#00F2FE] shrink-0" />
                      <span>{item.title}</span>
                    </div>
                    <p className="text-xs text-slate-300/80 pl-6 leading-relaxed">{item.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </ScrollReveal>
      </div>

      <SeamlessAuroraBridge variant="cyan-left" />

      <CyberDomainsSection
        lang={lang}
        onOpenInquiryWithDomain={onOpenInquiryWithProject}
        onSelectCategoryDetail={onSelectCategoryDetail}
      />

      <SeamlessAuroraBridge variant="cobalt-right" />

      {/* University Streams */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <ScrollReveal direction="up" className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Supported <span className="aurora-text">Degree Streams</span>
          </h2>
          <p className="text-sm text-slate-300/80">
            Tailored to Anna University, VTU, JNTU, KTU, Mumbai University, and AICTE guidelines.
          </p>
        </ScrollReveal>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROJECT_CATEGORIES.map((cat, idx) => (
            <StaggerItem key={idx}>
              <div className="aurora-card rounded-2xl sm:rounded-3xl p-6 flex flex-col justify-between group h-full">
                <div>
                  <span className="aurora-pill text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                    Stream #{idx + 1}
                  </span>
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-200 transition-colors mt-4 mb-2">
                    {cat}
                  </h3>
                  <p className="text-xs text-slate-300/80 leading-relaxed">
                    Full source code, dataset, database, report documentation, and remote setup support.
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectCategoryDetail(cat, 'projects')}
                    className="text-xs font-semibold text-cyan-200 hover:text-white inline-flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onOpenInquiryWithProject(cat)}
                    className="text-xs font-semibold text-slate-300 hover:text-[#00F2FE] cursor-pointer transition-colors"
                  >
                    Inquire
                  </button>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </div>
  );
};

export default ProjectsPage;
