import { useTheme } from '../context/ThemeContext'

export default function Sidebar() {
  const { theme } = useTheme()

  const staffPicks = [
    {
      id: 1,
      tag: 'In Fitness And In Health',
      tagIcon: 'H',
      author: 'Lou Chalmer',
      verified: true,
      title: "I'm Not Reinventing Myself in 2026",
      date: '3d ago',
      timeIndicator: true
    },
    {
      id: 2,
      tag: 'In Reimagining the C...',
      author: 'Reimagining the Cl...',
      title: 'Why Americans Fortify Their Lives—And the Public Places That Can Heal the Divide',
      date: 'Jan 27'
    },
    {
      id: 3,
      avatar: 'AB',
      author: 'A Brothers\' Sister',
      title: 'Amazon Thinks I\'m Russian: The Quiet Occupation of My Keyboard',
      date: 'Jan 21'
    }
  ]

  return (
    <aside className="w-full lg:w-60 space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-4" style={{ color: theme.text.primary }}>
          Staff Picks
        </h2>
        
        <div className="space-y-6">
          {staffPicks.map((pick) => (
            <article 
              key={pick.id} 
              className="space-y-2 cursor-pointer transition-opacity hover:opacity-70"
            >
              {/* Tag */}
              {pick.tag && (
                <div className="flex items-center gap-2 text-xs">
                  {pick.tagIcon && (
                    <div 
                      className="w-4 h-4 rounded text-white flex items-center justify-center text-xs font-bold"
                      style={{ backgroundColor: theme.text.primary }}
                    >
                      {pick.tagIcon}
                    </div>
                  )}
                  <span style={{ color: theme.text.secondary }}>
                    {pick.tag}
                  </span>
                  {pick.verified && <span>✓</span>}
                </div>
              )}

              {/* Author */}
              {pick.author && (
                <div className="flex items-center gap-2 text-xs">
                  {pick.avatar && (
                    <div 
                      className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{ backgroundColor: theme.bg.secondary, color: theme.text.primary }}
                    >
                      {pick.avatar}
                    </div>
                  )}
                  <span style={{ color: theme.text.secondary }}>
                    {pick.author}
                  </span>
                </div>
              )}

              {/* Title */}
              <h3 
                className="font-bold text-sm leading-tight"
                style={{ color: theme.text.primary }}
              >
                {pick.title}
              </h3>

              {/* Date */}
              <div className="flex items-center gap-2 text-xs" style={{ color: theme.text.tertiary }}>
                {pick.timeIndicator && (
                  <span className="text-lg" style={{ color: '#ffb81c' }}>◆</span>
                )}
                <span>{pick.date}</span>
              </div>
            </article>
          ))}
        </div>

        {/* See full list link */}
        <div className="mt-6 pt-4" style={{ borderTopColor: theme.card.border, borderTopWidth: '1px' }}>
          <a 
            href="#" 
            className="text-sm hover:underline transition-colors"
            style={{ color: theme.text.secondary }}
          >
            See the full list
          </a>
        </div>
      </div>
    </aside>
  )
}
