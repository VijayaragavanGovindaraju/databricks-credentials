import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  X,
} from 'lucide-react';
import { PILLAR_MAP, type Credential } from '../data/credentials';
import { BadgeImage } from './BadgeImage';
import { PillarIcon } from './PillarIcon';

interface CredentialDrawerProps {
  credential: Credential | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  currentIndex: number;
  listLength: number;
}

export function CredentialDrawer({
  credential,
  onClose,
  onNavigate,
  currentIndex,
  listLength,
}: CredentialDrawerProps) {
  const [copied, setCopied] = useState(false);

  // Close with Escape and step through credentials with ArrowLeft / ArrowRight
  useEffect(() => {
    if (!credential) return;
    setCopied(false);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && listLength > 1) {
        onNavigate('next');
      } else if (event.key === 'ArrowLeft' && listLength > 1) {
        onNavigate('prev');
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [credential, listLength, onClose, onNavigate]);

  const handleCopyLink = async (href: string) => {
    try {
      await navigator.clipboard.writeText(href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {credential && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="credential-drawer-title"
        >
          {/* Clean frosted backdrop overlay */}
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-label="Close credential details"
            className="fixed inset-0 bg-slate-900/20 backdrop-blur-[2px]"
          />

          {/* Right-side Databricks slide-over panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{
              type: 'spring',
              stiffness: 390,
              damping: 38,
              mass: 0.9,
            }}
            className="relative z-10 flex h-full w-full max-w-[460px] flex-col border-l border-[#E5E7EB] bg-white shadow-drawer"
          >
            {(() => {
              const pillar = PILLAR_MAP[credential.pillarId];
              const verifyHref = credential.verifyUrl;

              return (
                <>
                  {/* Signature Databricks Lava Orange top accent */}
                  <div className="h-[3px] w-full shrink-0 bg-[#FF3621]" />

                  {/* Drawer Top Bar */}
                  <div className="flex items-center justify-between border-b border-[#E5E7EB] px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center rounded-md border border-[#FF3621]/25 bg-[#FF3621]/[0.07] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#FF3621]">
                        {credential.id}
                      </span>
                      <span className="rounded-md border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-0.5 text-[11px] font-medium text-[#4B5563]">
                        {credential.type}
                      </span>
                      {credential.issued && (
                        <span className="font-mono text-[11px] text-[#6B7280]">
                          {credential.issued}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Close drawer"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#6B7280] transition-colors hover:bg-[#F8F9FA] hover:text-[#1B3139]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Scrollable Body */}
                  <div className="thin-scroll flex-1 overflow-y-auto overscroll-contain px-6 py-6">
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1 text-xs font-medium text-[#1B3139]">
                      <PillarIcon
                        pillarId={pillar.id}
                        className="h-3.5 w-3.5 text-[#FF3621]"
                      />
                      <span>
                        {pillar.code} {pillar.shortTitle}
                      </span>
                    </div>

                    {/* Large Official Accredible Badge Preview */}
                    <div className="mt-4 flex h-[228px] w-full items-center justify-center rounded-2xl border border-[#E5E7EB] bg-[#F8F9FA] p-5">
                      <BadgeImage
                        src={credential.imageUrl}
                        alt={`${credential.title} official Databricks badge`}
                        loading="lazy"
                        fallbackLabel={credential.type}
                        fallbackIconClassName="h-12 w-12 text-[#9CA3AF]"
                        fallbackClassName="flex h-full w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#D1D5DB] bg-white/80 text-[#6B7280]"
                        imgClassName="max-h-full max-w-full object-contain drop-shadow-[0_12px_22px_rgba(27,49,57,0.18)]"
                      />
                    </div>

                    <h2
                      id="credential-drawer-title"
                      className="mt-5 text-2xl font-bold leading-snug tracking-[-0.02em] text-[#1B3139]"
                    >
                      {credential.title}
                    </h2>

                    <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs text-emerald-900">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      <span>
                        <strong>Databricks Partner Academy</strong> — Verified
                        individual badge on Accredible.
                      </span>
                    </div>

                    <div className="mt-6">
                      <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#6B7280]">
                        Summary &amp; Key Takeaway
                      </h3>
                      <div className="mt-2.5 rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-4">
                        <p className="text-[14.5px] leading-relaxed text-[#1B3139]">
                          {credential.takeaway}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6">
                      <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#6B7280]">
                        Pillar Layer
                      </h3>
                      <p className="mt-1.5 text-[13.5px] font-semibold text-[#1B3139]">
                        {pillar.code} — {pillar.title}
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#4B5563]">
                        {pillar.subtitle}
                      </p>
                    </div>

                    <div className="mt-6">
                      <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#6B7280]">
                        Keywords &amp; Topics
                      </h3>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {credential.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#4B5563]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Sticky Footer CTA */}
                  <div className="shrink-0 border-t border-[#E5E7EB] bg-[#F8F9FA]/80 px-6 py-4">
                    <div className="flex items-center gap-2.5">
                      <a
                        href={verifyHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#FF3621] px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition-colors hover:bg-[#E02815] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3621] focus-visible:ring-offset-2"
                      >
                        <span>Verify Credential on Accredible</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0" />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyLink(verifyHref)}
                        title="Copy verification link"
                        aria-label="Copy verification link"
                        className="inline-flex h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 text-xs font-semibold text-[#1B3139] transition-colors hover:border-[#1B3139]/40"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4 text-emerald-600" />
                            <span className="text-emerald-700">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4 text-[#6B7280]" />
                            <span className="sr-only sm:not-sr-only">Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    {listLength > 1 && (
                      <div className="mt-3 flex items-center justify-between border-t border-[#E5E7EB]/80 pt-3">
                        <button
                          type="button"
                          onClick={() => onNavigate('prev')}
                          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[#4B5563] transition-colors hover:bg-white hover:text-[#1B3139]"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                          <span>Previous</span>
                        </button>
                        <span className="font-mono text-[11px] tabular-nums text-[#6B7280]">
                          {currentIndex + 1} / {listLength}
                        </span>
                        <button
                          type="button"
                          onClick={() => onNavigate('next')}
                          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[#4B5563] transition-colors hover:bg-white hover:text-[#1B3139]"
                        >
                          <span>Next</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </>
              );
            })()}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
