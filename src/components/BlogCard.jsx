import { useTheme } from '../context/ThemeContext'

export default function BlogCard({ title, description, tags, date, readTime, featured, image, url }) {
  const { isDark, theme } = useTheme()

  const cardStyle = {
    backgroundColor: theme.card.bg,
    borderColor: theme.card.border,
  }

  return (
    <a 
      href={url || '#'}
      target={url ? '_blank' : undefined}
      rel={url ? 'noopener noreferrer' : undefined}
      className="group block"
    >
      <div 
        className={`h-full rounded-lg border transition-all hover:border-opacity-100 flex flex-col overflow-hidden ${featured ? '' : ''}`}
        style={cardStyle}
      >
        {/* Image */}
        {image && (
          <div className="w-full h-32 md:h-40 lg:h-48 overflow-hidden bg-gray-200">
            <img 
              src={image} 
              alt={title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}

        {/* Content */}
        <div className="p-3 md:p-4 flex flex-col flex-1">
          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex gap-2 mb-2 flex-wrap">
              {tags.slice(0, 1).map((tag, i) => (
                <span 
                  key={i}
                  className="text-xs px-2 py-1 rounded"
                  style={{
                    backgroundColor: theme.bg.secondary,
                    color: theme.text.secondary,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Title */}
          <h3 
            className="font-bold text-sm md:text-base leading-tight mb-2 group-hover:underline transition-all"
            style={{ color: theme.text.primary }}
          >
            {title.length > 80 ? title.slice(0, 80) + '...' : title}
          </h3>

          {/* Description - only for featured or larger cards */}
          {featured && description && (
            <p 
              className="text-sm leading-relaxed mb-3 flex-1"
              style={{ color: theme.text.secondary }}
            >
              {description.length > 120 ? description.slice(0, 120) + '...' : description}
            </p>
          )}

          {/* Footer - Date and Read Time */}
          <div 
            className="text-xs pt-3 border-t"
            style={{ borderColor: theme.card.border, color: theme.text.tertiary }}
          >
            {date}
          </div>
        </div>
      </div>
    </a>
  )
}
