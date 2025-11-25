// CurrentSeries - two-column layout
// Follows design.json: left = series cover, right = episode list
// Episode structure: number, title, speaker

import SectionHeader from '../components/SectionHeader'

function CurrentSeries() {
    const episodes = [
        {
            number: 1,
            title: 'Introduction to Purpose',
            speaker: 'Pastor John Smith'
        },
        {
            number: 2,
            title: 'Discovering Your Calling',
            speaker: 'Pastor Sarah Johnson'
        },
        {
            number: 3,
            title: 'Overcoming Obstacles',
            speaker: 'Pastor Michael Chen'
        },
        {
            number: 4,
            title: 'Living with Intention',
            speaker: 'Pastor Emily Davis'
        },
        {
            number: 5,
            title: 'The Journey Ahead',
            speaker: 'Pastor John Smith'
        }
    ]

    return (
        <section className="py-section bg-bg-surface" id="series">
            <div className="max-w-7xl mx-auto px-6">
                <SectionHeader
                    title="Current Series"
                    subtitle="Join us for our ongoing series on finding purpose"
                />

                {/* Two-column layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Left: Series Cover Image */}
                    <div className="relative aspect-square rounded-lg-custom overflow-hidden bg-bg-main shadow-card">
                        <img
                            src="https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&h=800&fit=crop"
                            alt="Current Series Cover"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div className="absolute bottom-0 left-0 right-0 p-8">
                            <h3 className="text-3xl font-bold text-text-primary mb-2">
                                Finding Purpose
                            </h3>
                            <p className="text-text-secondary">
                                A 5-week journey of discovery
                            </p>
                        </div>
                    </div>

                    {/* Right: Episode List */}
                    <div className="space-y-component">
                        {episodes.map((episode) => (
                            <div
                                key={episode.number}
                                className="flex items-start gap-6 p-6 bg-bg-main rounded-md-custom hover:bg-opacity-80 transition-all cursor-pointer group"
                            >
                                {/* Episode Number */}
                                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-bg-surface flex items-center justify-center group-hover:bg-accent-teal transition-all">
                                    <span className="text-xl font-bold text-text-primary">
                                        {episode.number}
                                    </span>
                                </div>

                                {/* Episode Info */}
                                <div className="flex-1">
                                    <h4 className="text-card-title text-text-primary mb-1 group-hover:text-accent-teal transition-colors">
                                        {episode.title}
                                    </h4>
                                    <p className="text-sm text-text-secondary">
                                        {episode.speaker}
                                    </p>
                                </div>

                                {/* Play Icon */}
                                <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <svg className="w-6 h-6 text-accent-teal" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CurrentSeries
