import { motion } from 'framer-motion';
import { ArrowUpRight, SearchX } from 'lucide-react';
import { TOTAL_CREDENTIALS_COUNT, type Credential } from '../data/credentials';
import { BadgeImage } from './BadgeImage';

interface CredentialGridProps {
  credentials: Credential[];
  selectedCredentialId: string | null;
  onSelectCredential: (credential: Credential) => void;
  onResetFilters: () => void;
  animationKey: string;
}

const cardEase = [0.22, 1, 0.36, 1] as [number, number, number, number];

export function CredentialGrid({
  credentials,
  selectedCredentialId,
  onSelectCredential,
  onResetFilters,
  animationKey,
}: CredentialGridProps) {
  if (credentials.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24 }}
        className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#D1D5DB] bg-white px-6 py-20 text-center"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] text-[#6B7280]">
          <SearchX className="h-5 w-5" />
        </div>
        <h2 className="mt-4 text-base font-semibold text-[#1B3139]">
          No credentials match your filter
        </h2>
        <p className="mt-1.5 max-w-sm text-sm text-[#6B7280]">
          Try clearing your search term or switching back to All Pillars to browse all{' '}
          {TOTAL_CREDENTIALS_COUNT} badges.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 rounded-lg bg-[#1B3139] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#FF3621]"
        >
          Reset filters
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      key={animationKey}
      layout
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
    >
      {credentials.map((cred, index) => {
        const isSelected = selectedCredentialId === cred.id;
        const enterDelay = Math.min(index, 11) * 0.022;

        return (
          <motion.div
            key={cred.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.24, delay: enterDelay, ease: cardEase },
            }}
            whileHover={{
              y: -4,
              transition: { duration: 0.16, ease: 'easeOut' },
            }}
            transition={{
              layout: { duration: 0.26, ease: cardEase },
            }}
            onClick={() => onSelectCredential(cred)}
            onKeyDown={(e) => {
              if (e.target !== e.currentTarget) return;
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectCredential(cred);
              }
            }}
            role="button"
            tabIndex={0}
            aria-haspopup="dialog"
            aria-expanded={isSelected}
            aria-label={`View details for ${cred.id}: ${cred.title}`}
            className={`group relative flex h-full cursor-pointer flex-col justify-between rounded-xl border bg-white p-5 text-left transition-[border-color,box-shadow] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3621]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F9FA] ${
              isSelected
                ? 'border-[#FF3621] shadow-card-hover ring-1 ring-[#FF3621]/20'
                : 'border-[#E5E7EB] shadow-card hover:border-[#FF3621]/60 hover:shadow-card-hover'
            }`}
          >
            <div>
              {/* Top Row: Monospace ID pill + Accredible credential type */}
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold tracking-tight transition-colors ${
                    isSelected
                      ? 'border-[#FF3621]/30 bg-[#FF3621]/[0.08] text-[#FF3621]'
                      : 'border-[#E5E7EB] bg-[#F8F9FA] text-[#1B3139] group-hover:border-[#FF3621]/30 group-hover:bg-[#FF3621]/[0.06] group-hover:text-[#FF3621]'
                  }`}
                >
                  {cred.id}
                </span>

                <span className="truncate text-[11.5px] font-medium text-[#6B7280]">
                  {cred.type}
                </span>
              </div>

              {/* Official Accredible Badge Showcase */}
              <div className="mt-3.5 flex h-[128px] w-full items-center justify-center rounded-lg border border-[#F3F4F6] bg-[#F8F9FA]/70 p-2.5 transition-colors duration-200 group-hover:border-[#E5E7EB] group-hover:bg-[#F8F9FA]">
                <BadgeImage
                  src={cred.imageUrl}
                  alt={`${cred.title} official Databricks badge`}
                  loading="lazy"
                  fallbackLabel={cred.type}
                  fallbackIconClassName="h-7 w-7 text-[#9CA3AF]"
                  fallbackClassName="flex h-full w-full flex-col items-center justify-center gap-1 rounded-md border border-dashed border-[#D1D5DB] bg-white/80 text-[#6B7280]"
                  imgClassName="max-h-full max-w-full object-contain drop-shadow-[0_6px_12px_rgba(27,49,57,0.14)] transition-transform duration-200 ease-out group-hover:scale-[1.04]"
                />
              </div>

              {/* Title */}
              <h3 className="mt-3.5 text-[15px] font-semibold leading-snug tracking-[-0.012em] text-[#1B3139] transition-colors duration-150 group-hover:text-[#FF3621]">
                {cred.title}
              </h3>

              {/* Concise 2-line Description */}
              <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#4B5563]">
                {cred.takeaway}
              </p>
            </div>

            {/* Bottom Row: Tags + direct Verify ↗ external link */}
            <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#F3F4F6] pt-3.5">
              <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                {cred.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="max-w-[140px] truncate rounded-md border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-0.5 text-[11px] font-medium text-[#4B5563]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={cred.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => e.stopPropagation()}
                title={`Verify "${cred.title}" directly on Accredible`}
                aria-label={`Verify ${cred.title} on Accredible (opens in new tab)`}
                className="group/verify inline-flex shrink-0 items-center gap-1 rounded-md px-1.5 py-1 text-[11.5px] font-semibold text-[#1B3139] transition-colors duration-150 hover:bg-[#FF3621]/[0.08] hover:text-[#FF3621] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3621]/40"
              >
                <span>Verify</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover/verify:-translate-y-0.5 group-hover/verify:translate-x-0.5" />
              </a>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
