import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { SEOHead } from '../components/SEOHead';
import { HolisticEmblem } from '../components/HolisticEmblem';
import { ProfessionalCard } from '../components/ProfessionalCard';
import { StudioPhotoCarousel } from '../components/StudioPhotoCarousel';
import { PROFESSIONISTI } from '../data/professionisti';
import { STUDIO_CONFIG } from '../data/studio';
import { 
  MapPin, 
  ShieldCheck, 
  Compass, 
  CheckCircle2, 
  ExternalLink 
} from 'lucide-react';

interface LoStudioPageProps {
  onNavigate: (path: string) => void;
  onSelectProfessional: (slug: string) => void;
}

export const LoStudioPage: React.FC<LoStudioPageProps> = ({ 
  onNavigate, 
  onSelectProfessional 
}) => {
  const breadcrumbItems = [
    { label: 'Lo Studio' }
  ];

  const loStudioSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': `${STUDIO_CONFIG.canonicalBaseUrl}/`
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Lo Studio',
            'item': `${STUDIO_CONFIG.canonicalBaseUrl}/lo-studio`
          }
        ]
      },
      {
        '@type': 'AboutPage',
        'name': 'Lo Studio Professionale 4M a Bollate | I professionisti e la struttura',
        'description': 'Informazioni sullo Studio Professionale 4M a Bollate (MI) in Via Madonnina 17. Sede di liberi professionisti della salute, della riabilitazione e del benessere.',
        'url': `${STUDIO_CONFIG.canonicalBaseUrl}/lo-studio`,
        'mainEntity': {
          '@id': `${STUDIO_CONFIG.canonicalBaseUrl}/#organization`
        }
      }
    ]
  };

  return (
    <>
      <SEOHead
        title="Lo Studio Professionale 4M a Bollate | I professionisti e la sede"
        description="Scopri la filosofia e la struttura di Studio Professionale 4M a Bollate (MI). Studio dove trovi specialisti della salute e del benessere psicofisico."
        canonicalPath="/lo-studio"
        schemaJson={loStudioSchema}
      />

      <div className="bg-[#f4f9fd] min-h-screen">
        {/* Breadcrumb Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 sm:pt-4">
          <Breadcrumb items={breadcrumbItems} onNavigate={onNavigate} />
        </div>

        {/* Hero Header Section - Compact on mobile */}
        <section className="pt-4 pb-6 sm:pt-8 sm:pb-14 bg-gradient-to-b from-[#b3e5fc]/35 to-transparent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0277bd]">
                Lo Studio Professionale
              </span>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-normal text-[#01579b] tracking-tight font-heading mt-1 sm:mt-2 mb-2 sm:mb-4">
                Lo Studio Professionale 4M a Bollate
              </h1>
              <p className="text-base sm:text-lg text-[#0277bd] font-serif italic mb-2 sm:mb-4 font-medium">
                “Dove mente e corpo ritrovano equilibrio”
              </p>
              <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
                Studio 4M è uno studio professionale pensato per accogliere persone che desiderano prendersi cura della propria salute, della riabilitazione fisica e del benessere psicofisico in un contesto ordinato, riservato e facilmente accessibile a Bollate.
              </p>
            </div>
          </div>
        </section>

        {/* Section 1: Filosofia & Payoff */}
        <section className="py-8 sm:py-16 bg-white border-y border-[#b3e5fc]/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              <div className="lg:col-span-7 space-y-3 sm:space-y-5">
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0277bd]">
                  La Nostra Visione
                </span>
                <h2 className="text-xl sm:text-3xl font-normal text-[#01579b] tracking-tight font-heading">
                  L'equilibrio integrato tra mente e corpo
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Il payoff dello studio — <em>“Dove mente e corpo ritrovano equilibrio”</em> — sintetizza la volontà di riunire in uno stesso luogo professionisti con percorsi e metodologie complementari.
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Il benessere di una persona non è mai un fatto unicamente articolare o meramente psicologico: posture alterate, tensioni emotive, abitudini alimentari e disordini muscolari sono spesso profondamente correlati. L'offerta di discipline differenti permette a ciascun individuo di trovare la risposta più coerente al proprio momento di vita.
                </p>

                <div className="pt-1 sm:pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 text-[11px] sm:text-xs text-slate-700">
                  <div className="flex items-start gap-2 sm:gap-2.5 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[#f4f9fd] border border-[#b3e5fc]/80 hover:border-[#039be5] transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-[#039be5] shrink-0 mt-0.5" />
                    <span>Rispetto della libera professione di ogni specialista</span>
                  </div>
                  <div className="flex items-start gap-2 sm:gap-2.5 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[#f4f9fd] border border-[#b3e5fc]/80 hover:border-[#039be5] transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-[#039be5] shrink-0 mt-0.5" />
                    <span>Ambiente accogliente, pulito e riservato</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col space-y-4 max-w-lg w-full mx-auto">
                {/* Carosello fotografico interattivo con le foto degli spazi */}
                <StudioPhotoCarousel />

                {/* Holistic Emblem Card: Clean, balanced, elegant */}
                <div className="p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl bg-white border border-[#b3e5fc] hover:border-[#039be5] shadow-sm hover:shadow-md transition-all flex items-center gap-3.5 sm:gap-4">
                  <div className="shrink-0 p-2 sm:p-2.5 rounded-2xl bg-[#f4f9fd] border border-[#b3e5fc]/80 shadow-2xs">
                    <HolisticEmblem size={64} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-[#01579b] leading-tight font-sans">
                      Mente e Corpo in Equilibrio
                    </h3>
                    <p className="text-xs sm:text-sm text-[#0277bd] font-semibold mt-0.5">
                      Approccio integrato alla salute
                    </p>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      L'unione di discipline mediche, riabilitative e del benessere per prendersi cura della persona nella sua totalità.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Section 2: Spazio fisico e modello operativo */}
        <section className="py-6 sm:py-12 lg:py-16 bg-[#f4f9fd]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center space-y-1.5 sm:space-y-3 mb-6 sm:mb-10">
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0277bd]">
                L'Organizzazione
              </span>
              <h2 className="text-xl sm:text-3xl font-normal text-[#01579b] tracking-tight font-heading">
                Come è strutturato lo studio
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Una gestione trasparente, pensata per mettere sempre al centro la relazione diretta tra paziente/cliente e professionista.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-6 max-w-4xl mx-auto">
              
              <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-[#b3e5fc]/80 hover:border-[#039be5] hover:shadow-lg hover:shadow-[#039be5]/10 transition-all">
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#b3e5fc]/50 text-[#01579b] border border-[#039be5]/30 flex items-center justify-center shrink-0 shadow-xs">
                    <ShieldCheck className="w-5 h-5 text-[#0277bd]" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#01579b] font-sans leading-tight">
                    Spazi per visite e trattamenti
                  </h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Lo studio in Via Madonnina 17 dispone di ambienti dedicati alle visite specialistiche, ai trattamenti di fisioterapia, osteopatia e riflessologia, nonché a colloqui di sostegno psicologico in totale riservatezza.
                </p>
              </div>

              <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-[#b3e5fc]/80 hover:border-[#039be5] hover:shadow-lg hover:shadow-[#039be5]/10 transition-all">
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#b3e5fc]/50 text-[#01579b] border border-[#039be5]/30 flex items-center justify-center shrink-0 shadow-xs">
                    <Compass className="w-5 h-5 text-[#0277bd]" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#01579b] font-sans leading-tight">
                    Rapporto diretto e senza intermediari
                  </h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Non essendo presente un centralino unico o una segreteria, l'individuo concorda date, orari, quesiti clinici e tariffe direttamente con il libero professionista di riferimento.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Section 3: Griglia completa dei 12 professionisti */}
        <section className="py-10 sm:py-24 bg-white border-t border-[#b3e5fc]/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-6 sm:mb-12">
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#0277bd]">
                Il Team di Professionisti
              </span>
              <h2 className="text-2xl sm:text-3xl font-normal text-[#01579b] tracking-tight font-heading mt-1">
                Tutti i professionisti dello studio
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 sm:mt-2">
                Consulta le schede per visualizzare le prestazioni, gli orari indicativi e le note informative relative a ciascun professionista.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-6">
              {PROFESSIONISTI.map((prof) => (
                <ProfessionalCard
                  key={prof.id}
                  professional={prof}
                  onViewProfile={(slug) => onSelectProfessional(slug)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Recapiti e Sede */}
        <section className="py-16 bg-gradient-to-r from-[#b3e5fc]/30 via-white to-[#b3e5fc]/30 border-t border-[#b3e5fc]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-[#b3e5fc]/50 border border-[#039be5]/40 flex items-center justify-center mx-auto shadow-xs">
              <MapPin className="w-7 h-7 text-[#0277bd]" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-normal text-[#01579b] font-heading">
              Sede e recapiti a Bollate
            </h2>
            <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
              Lo Studio Professionale 4M si trova in <strong>{STUDIO_CONFIG.address}</strong>. Per informazioni dettagliate su come raggiungere lo studio o per inviare una richiesta, consulta la pagina dedicata.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/contatti')}
                className="px-7 py-3.5 text-xs font-semibold text-white bg-gradient-to-r from-[#01579b] to-[#0277bd] hover:from-[#0277bd] hover:to-[#039be5] rounded-xl transition-all shadow-md shadow-[#0277bd]/25 focus-ring"
              >
                Vai alla pagina Contatti
              </button>
              <a
                href={STUDIO_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-bold text-[#01579b] bg-white hover:bg-[#b3e5fc]/25 border-2 border-[#b3e5fc] hover:border-[#039be5] rounded-xl transition-all shadow-xs focus-ring"
              >
                <span>Indicazioni stradali</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#039be5]" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
