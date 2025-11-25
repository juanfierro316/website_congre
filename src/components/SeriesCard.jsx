// SeriesCard - wider banner with title overlay
// Follows design.json: hover zoom and lighten effect

function SeriesCard({ image, title, episodeCount }) {
    return (
        <div className="group cursor-pointer">
            <div className="relative aspect-[16/10] rounded-md-custom overflow-hidden bg-bg-surface">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105 group-hover:brightness-110"
                />

                {/* Dark gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                {/* Title Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-card-title text-text-primary mb-1">
                        {title}
                    </h3>
                    <p className="text-sm text-text-secondary">
                        {episodeCount} {episodeCount === 1 ? 'Episode' : 'Episodes'}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default SeriesCard
