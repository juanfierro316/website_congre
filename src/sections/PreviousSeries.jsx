// PreviousSeries - 3-column grid
// Follows design.json: image with title overlay, hover zoom effect

import SeriesCard from '../components/SeriesCard'
import SectionHeader from '../components/SectionHeader'

function PreviousSeries() {
    const series = [
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=500&fit=crop',
            title: 'Faith in Action',
            episodeCount: 6
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=500&fit=crop',
            title: 'The Gospel of John',
            episodeCount: 12
        },
        {
            id: 3,
            image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=500&fit=crop',
            title: 'Building Community',
            episodeCount: 4
        },
        {
            id: 4,
            image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=500&fit=crop',
            title: 'Prayer and Worship',
            episodeCount: 8
        },
        {
            id: 5,
            image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&h=500&fit=crop',
            title: 'Love and Compassion',
            episodeCount: 5
        },
        {
            id: 6,
            image: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=800&h=500&fit=crop',
            title: 'Spiritual Growth',
            episodeCount: 7
        }
    ]

    return (
        <section className="py-section">
            <div className="max-w-7xl mx-auto px-6">
                <SectionHeader
                    title="Previous Series"
                    subtitle="Explore our archive of past sermon series"
                />

                {/* 3-column grid - responsive */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {series.map((item) => (
                        <SeriesCard key={item.id} {...item} />
                    ))}
                </div>

                {/* View All Button */}
                <div className="text-center mt-12">
                    <button className="px-8 py-3 rounded-full border border-text-secondary text-text-secondary font-medium hover:border-white hover:text-white transition-all">
                        View All Series
                    </button>
                </div>
            </div>
        </section>
    )
}

export default PreviousSeries
