import { useTheme } from '../context/ThemeContext'

export default function Footer() {
  const { isDark, theme } = useTheme()

  return (
    <footer className="border-t py-8 px-4 md:px-6 transition-colors duration-300" style={{ borderColor: theme.card.border, backgroundColor: theme.bg.primary }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col gap-6 md:gap-8">
          <div>
            <span className="font-bold text-lg" style={{ color: theme.text.primary }}>Blogorie</span>
            <p className="text-sm mt-1 transition-colors" style={{ color: theme.text.secondary }}>
              Thoughts worth sharing, ideas that stick.
            </p>
          </div>

          <div className="flex gap-8 text-sm">
            {[
              { title: 'About', href: '#' },
              { title: 'Privacy', href: '#' },
              { title: 'Contact', href: '#' }
            ].map((link) => (
              <a 
                key={link.title}
                href={link.href} 
                className="hover:underline transition-colors" 
                style={{ color: theme.text.secondary }}
              >
                {link.title}
              </a>
            ))}
          </div>
        </div>

        <div 
          className="mt-8 text-xs transition-colors pt-6"
          style={{ borderColor: theme.card.border, borderTopWidth: '1px', color: theme.text.tertiary }}
        >
          <p>&copy; 2025 Blogorie. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
