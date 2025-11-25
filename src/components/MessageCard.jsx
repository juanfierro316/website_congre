// MessageCard - 16:9 aspect ratio with play icon overlay
// Follows design.json: thumbnail, play icon, title, metadata
// Hover effect: scale 1.03

function MessageCard({ image, title, date, speaker }) {
    return (
        <div className="flex-shrink-0 w-80 group cursor-pointer">
            {/* 16:9 Thumbnail with Play Icon Overlay */}
            <div className="relative aspect-video rounded-md-custom overflow-hidden mb-4 bg-bg-surface">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                {/* Play Icon Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-all">
                        <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Card Content */}
            <div className="space-y-1">
                <h3 className="text-card-title text-text-primary line-clamp-2 group-hover:text-accent-teal transition-colors">
                    {title}
                </h3>
                <p className="text-sm text-text-secondary">
                    {speaker} • {date}
                </p>
            </div>
        </div>
    )
}

export default MessageCard
