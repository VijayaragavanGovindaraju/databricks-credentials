import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  LayoutGrid,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  X,
} from 'lucide-react';
import {
  ACCREDIBLE_WALLET_URL,
  PILLARS,
  TOTAL_CREDENTIALS_COUNT,
  type PillarId,
} from '../data/credentials';
import { DatabricksMark } from './DatabricksMark';
import { PillarIcon } from './PillarIcon';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activePillar: PillarId | 'all';
  onPillarChange: (pillar: PillarId | 'all') => void;
  pillarCounts: Record<PillarId, number>;
  searchMatchCounts: Record<PillarId, number>;
  totalSearchMatches: number;
  focusSearchToken: number;
}

const SIDEBAR_LABELS: Record<PillarId, string> = {
  'data-engineering': 'L1 Data Engineering',
  'ai-governance': 'L2 AI & Governance',
  lakebase: 'L3 Lakebase & Ops DBs',
  'enterprise-architecture': 'L4 Architecture & Migration',
};

const SIDEBAR_SPRING = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 36,
  mass: 0.9,
};

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  searchQuery,
  onSearchChange,
  activePillar,
  onPillarChange,
  pillarCounts,
  searchMatchCounts,
  totalSearchMatches,
  focusSearchToken,
}: SidebarProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);
  const hasSearch = searchQuery.trim().length > 0;

  // Programmatically focus search when Cmd+K / "/" is pressed or collapsed search icon clicked
  useEffect(() => {
    if (focusSearchToken === 0) return;
    const timer = window.setTimeout(() => {
      const target = mobileOpen ? mobileSearchInputRef.current : searchInputRef.current;
      target?.focus();
      target?.select();
    }, 150);
    return () => window.clearTimeout(timer);
  }, [focusSearchToken, mobileOpen]);

  const navItems: Array<{
    id: PillarId | 'all';
    label: string;
    shortTitle: string;
    count: number;
    total: number;
  }> = [
    {
      id: 'all',
      label: 'All Pillars',
      shortTitle: 'All Pillars',
      count: hasSearch ? totalSearchMatches : TOTAL_CREDENTIALS_COUNT,
      total: TOTAL_CREDENTIALS_COUNT,
    },
    ...PILLARS.map((pillar) => ({
      id: pillar.id,
      label: SIDEBAR_LABELS[pillar.id],
      shortTitle: SIDEBAR_LABELS[pillar.id],
      count: hasSearch ? searchMatchCounts[pillar.id] : pillarCounts[pillar.id],
      total: pillarCounts[pillar.id],
    })),
  ];

  const handleSelectPillar = (id: PillarId | 'all') => {
    onPillarChange(id);
    if (mobileOpen) onCloseMobile();
  };

  const renderSidebarContent = (isCompact: boolean, isMobile = false) => (
    <div className="flex h-full flex-col bg-white">
      {/* Brand Header */}
      <div
        className={`flex h-[68px] shrink-0 items-center border-b border-[#E5E7EB] ${
          isCompact ? 'justify-center px-2' : 'justify-between px-4'
        }`}
      >
        <div className={`flex min-w-0 items-center ${isCompact ? '' : 'gap-2.5'}`}>
          <button
            type="button"
            onClick={() => {
              if (isCompact) onToggleCollapse();
              else handleSelectPillar('all');
            }}
            title={isCompact ? 'Expand sidebar' : 'Databricks Credentials'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#FF3621]/20 bg-[#FF3621]/[0.06] transition-colors hover:bg-[#FF3621]/[0.12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3621]/40"
          >
            <DatabricksMark className="h-5 w-5" />
          </button>

          {!isCompact && (
            <div className="min-w-0">
              <p className="truncate text-[14px] font-bold leading-tight tracking-[-0.015em] text-[#1B3139]">
                Databricks Credentials
              </p>
              <span className="mt-0.5 inline-flex items-center rounded bg-[#F8F9FA] px-1.5 py-[1px] font-mono text-[9.5px] font-semibold uppercase tracking-[0.06em] text-[#6B7280] ring-1 ring-inset ring-[#E5E7EB]">
                Partner Academy
              </span>
            </div>
          )}
        </div>

        {!isCompact && !isMobile && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Collapse sidebar"
            title="Collapse sidebar"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#6B7280] transition-colors hover:bg-[#F8F9FA] hover:text-[#1B3139] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3621]/30"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        )}

        {isMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#6B7280] transition-colors hover:bg-[#F8F9FA] hover:text-[#1B3139]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Quick Search */}
      <div className={`shrink-0 pt-4 ${isCompact ? 'px-3' : 'px-4'}`}>
        {isCompact ? (
          <button
            type="button"
            onClick={() => {
              onToggleCollapse();
              window.setTimeout(() => {
                searchInputRef.current?.focus();
              }, 220);
            }}
            aria-label="Search credentials"
            title="Search credentials (⌘K or /)"
            className="flex h-10 w-full items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] text-[#4B5563] transition-colors hover:border-[#1B3139]/30 hover:text-[#1B3139]"
          >
            <Search className="h-4 w-4" />
          </button>
        ) : (
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B7280]" />
            <input
              ref={isMobile ? mobileSearchInputRef : searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Quick search..."
              aria-label="Search credentials"
              className="w-full rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] py-2 pl-9 pr-12 text-[13px] text-[#1B3139] placeholder:text-[#6B7280] transition-colors focus:border-[#1B3139] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF3621]/15"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-[#6B7280] transition-colors hover:bg-[#E5E7EB]/60 hover:text-[#1B3139]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-[#E5E7EB] bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#6B7280]">
                ⌘K
              </kbd>
            )}
          </div>
        )}
      </div>

      {/* Expand Toggle Button when collapsed */}
      {isCompact && !isMobile && (
        <div className="mt-2 px-3">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
            title="Expand sidebar"
            className="flex h-9 w-full items-center justify-center rounded-lg text-[#6B7280] transition-colors hover:bg-[#F8F9FA] hover:text-[#1B3139]"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Pillar Filter Navigation */}
      <nav
        aria-label="Credential pillars"
        className={`thin-scroll mt-5 flex-1 overflow-y-auto ${
          isCompact ? 'px-3' : 'px-3'
        }`}
      >
        {!isCompact && (
          <p className="mb-2 px-2 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#6B7280]">
            Pillars
          </p>
        )}

        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = activePillar === item.id;
            const layoutSuffix = isMobile ? 'mobile' : 'desktop';

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleSelectPillar(item.id)}
                  aria-current={isActive ? 'true' : undefined}
                  title={isCompact ? `${item.shortTitle} (${item.count})` : undefined}
                  className={`group relative flex w-full items-center rounded-lg text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3621]/30 ${
                    isCompact
                      ? 'h-10 justify-center px-0'
                      : 'justify-between gap-2 px-2.5 py-2.5'
                  } ${
                    isActive
                      ? 'text-[#1B3139]'
                      : 'text-[#4B5563] hover:bg-[#F8F9FA]/80 hover:text-[#1B3139]'
                  }`}
                >
                  {/* Smooth sliding active background pill */}
                  {isActive && (
                    <motion.span
                      layoutId={`sidebar-active-pill-${layoutSuffix}`}
                      transition={SIDEBAR_SPRING}
                      className="absolute inset-0 rounded-lg bg-[#F8F9FA] ring-1 ring-inset ring-[#E5E7EB]"
                    />
                  )}

                  {/* Sliding Databricks Lava Orange left indicator bar */}
                  {isActive && (
                    <motion.span
                      layoutId={`sidebar-active-bar-${layoutSuffix}`}
                      transition={SIDEBAR_SPRING}
                      className={`absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-[#FF3621] ${
                        isCompact ? '-left-0.5' : ''
                      }`}
                    />
                  )}

                  <span className="relative z-10 flex min-w-0 items-center gap-2.5">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-colors ${
                        isActive
                          ? 'text-[#FF3621]'
                          : 'text-[#6B7280] group-hover:text-[#1B3139]'
                      }`}
                    >
                      {item.id === 'all' ? (
                        <LayoutGrid className="h-4 w-4" />
                      ) : (
                        <PillarIcon pillarId={item.id} className="h-4 w-4" />
                      )}
                    </span>

                    {!isCompact && (
                      <span
                        className={`truncate text-[12.5px] leading-snug ${
                          isActive ? 'font-semibold text-[#1B3139]' : 'font-medium'
                        }`}
                      >
                        {item.label}
                      </span>
                    )}
                  </span>

                  {!isCompact && (
                    <span
                      className={`relative z-10 shrink-0 rounded-full px-2 py-0.5 font-mono text-[10.5px] font-medium tabular-nums transition-colors ${
                        isActive
                          ? 'bg-white text-[#1B3139] ring-1 ring-inset ring-[#E5E7EB]'
                          : 'bg-[#F3F4F6] text-[#6B7280] group-hover:bg-white group-hover:text-[#1B3139]'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer Quick Stats & Verify Wallet CTA */}
      <div
        className={`shrink-0 border-t border-[#E5E7EB] ${
          isCompact ? 'p-3' : 'p-4'
        }`}
      >
        {isCompact ? (
          <a
            href={ACCREDIBLE_WALLET_URL}
            target="_blank"
            rel="noopener noreferrer"
            title="Verify Wallet on Accredible"
            aria-label="Verify Wallet on Accredible"
            className="flex h-10 w-full items-center justify-center rounded-lg bg-[#1B3139] text-white transition-colors hover:bg-[#FF3621]"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        ) : (
          <div className="space-y-3">
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-2.5">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-semibold text-[#1B3139]">
                  {TOTAL_CREDENTIALS_COUNT} Credentials
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Verified</span>
                </span>
              </div>
              <p className="mt-1 truncate text-[11px] text-[#6B7280]">
                Vijayaragavan Govindaraju • Accredible
              </p>
            </div>

            <a
              href={ACCREDIBLE_WALLET_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1B3139] px-3.5 py-2.5 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-[#FF3621] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3621] focus-visible:ring-offset-2"
            >
              <span>Verify Wallet</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Collapsible Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 72 : 296 }}
        transition={SIDEBAR_SPRING}
        className="fixed bottom-0 left-0 top-0 z-30 hidden overflow-hidden border-r border-[#E5E7EB] bg-white shadow-sidebar lg:block"
      >
        {renderSidebarContent(collapsed, false)}
      </motion.aside>

      {/* Mobile Slide-Over Sidebar Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            className="fixed inset-0 z-50 flex lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Credentials navigation"
          >
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onCloseMobile}
              aria-label="Close menu"
              className="fixed inset-0 bg-[#1B3139]/35 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={SIDEBAR_SPRING}
              className="relative z-10 h-full w-[288px] max-w-[85vw] border-r border-[#E5E7EB] bg-white shadow-2xl"
            >
              {renderSidebarContent(false, true)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
