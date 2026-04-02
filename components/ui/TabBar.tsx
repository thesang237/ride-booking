'use client';

type TabIconName = 'home' | 'activity' | 'message' | 'user';

function TabIcon({ name, active }: { name: TabIconName; active: boolean }) {
  const stroke = active ? '#0D9E6F' : '#9CA3AF';
  const icons: Record<TabIconName, React.ReactElement> = {
    home: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    activity: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    message: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    user: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  };
  return icons[name];
}

const TABS: { icon: TabIconName; label: string; active: boolean }[] = [
  { icon: 'home', label: 'Home', active: true },
  { icon: 'activity', label: 'Activity', active: false },
  { icon: 'message', label: 'Messages', active: false },
  { icon: 'user', label: 'Account', active: false },
];

export default function TabBar() {
  return (
    <nav
      aria-label="Main navigation"
      className="h-20 bg-white border-t border-[#E5E7EB] flex items-center justify-around px-2 pb-4"
    >
      {TABS.map(tab => (
        <button
          key={tab.label}
          className="flex flex-col items-center gap-1 px-3"
          aria-current={tab.active ? 'page' : undefined}
        >
          <span aria-hidden="true">
            <TabIcon name={tab.icon} active={tab.active} />
          </span>
          <span className={`text-[11px] font-medium ${tab.active ? 'text-[#0D9E6F]' : 'text-[#9CA3AF]'}`}>
            {tab.label}
          </span>
        </button>
      ))}
    </nav>
  );
}
