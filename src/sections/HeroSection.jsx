// HeroSection - full-bleed background with dark gradient overlay
// Follows design.json: 60-70% viewport height, left-aligned content
// Elements: label, title (40px bold), description, tags, button, teal accent line

function HeroSection() {
    return (
        <section className="relative h-[70vh] min-h-[600px] flex items-end">
            {/* Full-bleed background image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=1920&h=1080&fit=crop"
                    alt="Hero background"
                    className="w-full h-full object-cover"
                />
                {/* Dark gradient overlay - bottom fade */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
                {/* Teal accent line */}
                <div className="w-16 h-1 bg-accent-teal mb-6"></div>

                {/* Latest Message Label */}
                <div className="mb-4">
                    <span className="text-small-label text-text-secondary tracking-wider">
                        LATEST MESSAGE
                    </span>
                </div>

                {/* Main Title - 40px bold with -1 tracking */}
                <h1 className="text-hero text-text-primary mb-4 max-w-3xl">
                    Finding Purpose in the Journey
                </h1>

                {/* Description */}
                <p className="text-body text-text-secondary mb-6 max-w-2xl">
                    Join us as we explore what it means to live with intention and discover
                    the deeper meaning in our everyday experiences.
                </p>

                {/* Metadata Tags */}
                <div className="flex flex-wrap gap-3 mb-8">
                    <span className="px-4 py-2 bg-bg-surface rounded-full text-sm text-text-secondary">
                        Pastor John Smith
                    </span>
                    <span className="px-4 py-2 bg-bg-surface rounded-full text-sm text-text-secondary">
                        November 17, 2025
                    </span>
                    <span className="px-4 py-2 bg-bg-surface rounded-full text-sm text-text-secondary">
                        45 min
                    </span>
                </div>

                {/* Primary Button - pill shape with white border */}
                <button className="px-8 py-3 rounded-full border border-white text-text-primary font-medium hover:bg-white hover:text-bg-main transition-all">
                    Watch Now
                </button>
            </div>
        </section>
    )
}

export default HeroSection
