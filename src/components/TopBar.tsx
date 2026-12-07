import React from 'react';

export type ActiveTab = 'console' | 'vpn' | 'homescreen' | 'utilities';

interface TopBarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onLaunchMlbb: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'console', label: 'Console' },
  { id: 'vpn', label: 'VPN Global' },
  { id: 'homescreen', label: 'Layar Utama' },
  { id: 'utilities', label: 'Utilitas' },
];

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  onSelectTab,
  onLaunchMlbb,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#07070a]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('console')}
          className="font-display flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 accent-ring rounded-md"
        >
          <img
            src="/src/assets/images/xenrw_cyber_emblem_1796633873230.jpg"
            alt="XENRW"
            referrerPolicy="no-referrer"
            className="h-7 w-7 rounded-md object-cover border border-white/15"
          />
          <span>XENRW</span>
        </button>

        {/* Zone 2: Desktop single-line navigation links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 accent-ring ${
                  isActive
                    ? 'text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full"
                    style={{ backgroundColor: 'var(--xen-accent)' }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onLaunchMlbb}
            className="accent-btn rounded-lg px-3.5 py-2 text-xs font-semibold text-white transition-transform active:scale-[0.98] whitespace-nowrap shrink-0 accent-ring"
          >
            Buka MLBB
          </button>
        </div>
      </div>

      {/* Mobile compact tab strip (all 4 destinations visible at 390px) */}
      <nav
        aria-label="Navigasi Mobile"
        className="grid grid-cols-4 border-t border-white/8 md:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`py-2.5 text-center text-[11px] font-semibold transition-colors whitespace-nowrap accent-ring ${
                isActive ? 'text-white bg-white/5' : 'text-zinc-400'
              }`}
              style={
                isActive
                  ? { boxShadow: 'inset 0 -2px 0 var(--xen-accent)' }
                  : undefined
              }
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
