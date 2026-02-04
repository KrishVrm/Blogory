import { useTheme } from '../context/ThemeContext'

export default function LeftSidebar() {
  const { theme } = useTheme()

  const navItems = [
    { label: 'Home', href: '#' },
    { label: 'Library', href: '#' },
    { label: 'Profile', href: '#' },
    { label: 'Stories', href: '#' },
    { label: 'Stats', href: '#' },
    { label: 'Following', href: '#' }
  ]

  return (
    <aside className="w-full hidden lg:block">
      <div className="flex flex-col items-start justify-start gap-4 border-b" style={{ borderColor: theme.card.border }}>
        <div className="flex flex-col gap-1">
          {navItems.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              className="px-3 py-2 rounded-lg transition-colors hover:opacity-70 text-sm"
              style={{ color: theme.text.primary }}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-3 w-full items-center">
          <button
            className="px-4 py-2 rounded-lg font-medium text-sm transition-colors"
            style={{ 
              backgroundColor: theme.text.primary, 
              color: theme.bg.primary 
            }}
          >
            Write
          </button>

          <a
            href="#"
            className="px-3 py-2 text-sm transition-colors hover:underline"
            style={{ color: theme.text.secondary }}
          >
            Sign in
          </a>
        </div>
      </div>
    </aside>
  )
}
