import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { ArrowUpDown, Menu, RotateCcw } from 'lucide-react';
import {
  CREDENTIALS,
  PILLAR_MAP,
  TOTAL_CREDENTIALS_COUNT,
  type Credential,
  type PillarId,
} from './data/credentials';
import { Sidebar } from './components/Sidebar';
import { CredentialGrid } from './components/CredentialGrid';
import { CredentialDrawer } from './components/CredentialDrawer';
import { DatabricksMark } from './components/DatabricksMark';

type SortOption = 'default' | 'title' | 'type';

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activePillar, setActivePillar] = useState<PillarId | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [focusSearchToken, setFocusSearchToken] = useState(0);
  const [selectedCredential, setSelectedCredential] = useState<Credential | null>(null);

  // Keyboard shortcuts: Cmd/Ctrl+K or "/" focuses sidebar quick search
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const isCmdK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
      const isSlash =
        event.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT';

      if (isCmdK || isSlash) {
        event.preventDefault();
        if (window.innerWidth < 1024) {
          setMobileMenuOpen(true);
        } else {
          setSidebarCollapsed(false);
        }
        setFocusSearchToken((t) => t + 1);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Total credential count per pillar
  const pillarCounts = useMemo<Record<PillarId, number>>(() => {
    const counts: Record<PillarId, number> = {
      'data-engineering': 0,
      'ai-governance': 0,
      lakebase: 0,
      'enterprise-architecture': 0,
    };
    for (const cred of CREDENTIALS) {
      counts[cred.pillarId] += 1;
    }
    return counts;
  }, []);

  // Search-filtered credential set (used to show live pillar match counts in sidebar)
  const searchMatchedCredentials = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CREDENTIALS;
    return CREDENTIALS.filter(
      (cred) =>
        cred.title.toLowerCase().includes(q) ||
        cred.shortLabel.toLowerCase().includes(q) ||
        cred.id.toLowerCase().includes(q) ||
        cred.type.toLowerCase().includes(q) ||
        cred.takeaway.toLowerCase().includes(q) ||
        cred.tags.some((tag) => tag.toLowerCase().includes(q)),
    );
  }, [searchQuery]);

  const searchMatchCounts = useMemo<Record<PillarId, number>>(() => {
    const counts: Record<PillarId, number> = {
      'data-engineering': 0,
      'ai-governance': 0,
      lakebase: 0,
      'enterprise-architecture': 0,
    };
    for (const cred of searchMatchedCredentials) {
      counts[cred.pillarId] += 1;
    }
    return counts;
  }, [searchMatchedCredentials]);

  // Final filtered & sorted credential list
  const visibleCredentials = useMemo(() => {
    const list =
      activePillar === 'all'
        ? searchMatchedCredentials
        : searchMatchedCredentials.filter((c) => c.pillarId === activePillar);

    if (sortBy === 'title') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortBy === 'type') {
      return [...list].sort(
        (a, b) => a.type.localeCompare(b.type) || a.id.localeCompare(b.id),
      );
    }
    return list;
  }, [searchMatchedCredentials, activePillar, sortBy]);

  const hasActiveFilter =
    searchQuery.trim().length > 0 || activePillar !== 'all' || sortBy !== 'default';

  const activeHeading =
    activePillar === 'all' ? 'All Credentials' : PILLAR_MAP[activePillar].title;

  const activeSubtitle =
    activePillar === 'all'
      ? 'Vijayaragavan Govindaraju — Data Engineering, AI Governance, Lakebase & Enterprise Architecture'
      : PILLAR_MAP[activePillar].subtitle;

  // Keep drawer navigation aligned with the currently visible list
  const navigationList = useMemo(() => {
    if (
      selectedCredential &&
      visibleCredentials.some((c) => c.id === selectedCredential.id)
    ) {
      return visibleCredentials;
    }
    return CREDENTIALS;
  }, [visibleCredentials, selectedCredential]);

  const selectedIndex = useMemo(() => {
    if (!selectedCredential) return -1;
    return navigationList.findIndex((c) => c.id === selectedCredential.id);
  }, [navigationList, selectedCredential]);

  const handleNavigate = useCallback(
    (direction: 'prev' | 'next') => {
      if (navigationList.length === 0 || selectedIndex === -1) return;
      const offset = direction === 'next' ? 1 : -1;
      const nextIndex =
        (selectedIndex + offset + navigationList.length) % navigationList.length;
      setSelectedCredential(navigationList[nextIndex]);
    },
    [navigationList, selectedIndex],
  );

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setActivePillar('all');
    setSortBy('default');
  }, []);

  // Desktop left margin tracks collapsed/expanded sidebar cleanly without overflow
  const mainPaddingClass = sidebarCollapsed ? 'lg:pl-[72px]' : 'lg:pl-[296px]';

  // Unique animation key triggers crisp staggered fade-up when switching pillar/sort
  const gridAnimationKey = `${activePillar}-${sortBy}-${searchQuery.trim().toLowerCase()}`;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-hidden bg-[#F8F9FA] text-[#1B3139]">
        {/* Fixed Collapsible Left Sidebar + Mobile Drawer */}
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activePillar={activePillar}
          onPillarChange={setActivePillar}
          pillarCounts={pillarCounts}
          searchMatchCounts={searchMatchCounts}
          totalSearchMatches={searchMatchedCredentials.length}
          focusSearchToken={focusSearchToken}
        />

        {/* Mobile Top Navigation Bar */}
        <div className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[#E5E7EB] bg-white/95 px-4 backdrop-blur-sm lg:hidden">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#1B3139] transition-colors hover:bg-[#F8F9FA]"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2">
              <DatabricksMark className="h-5 w-5" />
              <span className="text-sm font-bold tracking-[-0.01em] text-[#1B3139]">
                Databricks Credentials
              </span>
            </div>
          </div>

          <span className="rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[#1B3139]">
            {visibleCredentials.length}/{TOTAL_CREDENTIALS_COUNT}
          </span>
        </div>

        {/* Main Content Area (smoothly tracks sidebar width) */}
        <div
          className={`flex min-h-screen flex-col transition-[padding-left] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${mainPaddingClass}`}
        >
          {/* Minimal Clean Main Header */}
          <header className="border-b border-[#E5E7EB] bg-[#F8F9FA]/95 px-5 py-7 sm:px-8 lg:px-10">
            <div className="mx-auto flex max-w-[1440px] flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <motion.div
                key={activePillar}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="min-w-0"
              >
                <h1 className="text-2xl font-bold tracking-[-0.025em] text-[#1B3139] sm:text-[28px]">
                  {activeHeading}
                </h1>
                <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-[#4B5563]">
                  {activeSubtitle}
                </p>
              </motion.div>

              {/* Right: Live Count + Clean Sort / Reset Controls */}
              <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
                <span className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1.5 font-mono text-[12px] font-medium tabular-nums text-[#4B5563]">
                  Showing{' '}
                  <strong className="font-semibold text-[#1B3139]">
                    {visibleCredentials.length}
                  </strong>{' '}
                  of {TOTAL_CREDENTIALS_COUNT}
                </span>

                <div className="relative inline-flex items-center">
                  <ArrowUpDown className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[#6B7280]" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Sort credentials"
                    className="cursor-pointer appearance-none rounded-lg border border-[#E5E7EB] bg-white py-1.5 pl-8 pr-7 text-[12.5px] font-medium text-[#1B3139] transition-colors hover:border-[#1B3139]/40 focus:border-[#1B3139] focus:outline-none focus:ring-2 focus:ring-[#FF3621]/15"
                  >
                    <option value="default">Default order</option>
                    <option value="title">Title A–Z</option>
                    <option value="type">By type</option>
                  </select>
                  <svg
                    viewBox="0 0 12 12"
                    fill="none"
                    className="pointer-events-none absolute right-2.5 h-3 w-3 text-[#6B7280]"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 4.5 6 7.5l3-3"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {hasActiveFilter && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-[12.5px] font-medium text-[#FF3621] transition-colors hover:border-[#FF3621]/40 hover:bg-[#FF3621]/[0.05]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>
          </header>

          {/* 2D Credential Card Grid */}
          <main className="flex-1 px-5 py-7 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-[1440px]">
              <CredentialGrid
                credentials={visibleCredentials}
                selectedCredentialId={selectedCredential?.id ?? null}
                onSelectCredential={setSelectedCredential}
                onResetFilters={handleResetFilters}
                animationKey={gridAnimationKey}
              />
            </div>
          </main>

          {/* Minimal Footer */}
          <footer className="border-t border-[#E5E7EB] bg-white/70 px-5 py-5 sm:px-8 lg:px-10">
            <div className="mx-auto flex max-w-[1440px] flex-col gap-2 text-xs text-[#6B7280] sm:flex-row sm:items-center sm:justify-between">
              <p>
                <strong className="font-semibold text-[#1B3139]">
                  Vijayaragavan Govindaraju
                </strong>{' '}
                • {TOTAL_CREDENTIALS_COUNT} Databricks Partner Academy Credentials
              </p>
              <p className="font-medium text-[#4B5563]">
                Click any card for full details or use Verify ↗ for direct Accredible access
              </p>
            </div>
          </footer>
        </div>

        {/* Right-Side Credential Detail Drawer */}
        <CredentialDrawer
          credential={selectedCredential}
          onClose={() => setSelectedCredential(null)}
          onNavigate={handleNavigate}
          currentIndex={selectedIndex}
          listLength={navigationList.length}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
