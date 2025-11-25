// RecentMessages - horizontal carousel with scroll-snap
// Follows design.json: horizontal cards carousel, 16:9 aspect ratio
// Uses CSS scroll-snap for smooth scrolling

import MessageCard from '../components/MessageCard'
import SectionHeader from '../components/SectionHeader'

function RecentMessages() {
    const messages = [
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=450&fit=crop',
            title: 'The Power of Community',
            speaker: 'Pastor Sarah Johnson',
            date: 'Nov 15, 2025'
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&h=450&fit=crop',
            title: 'Walking in Faith',
            speaker: 'Pastor Michael Chen',
            date: 'Nov 10, 2025'
        },
        {
            id: 3,
            image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&h=450&fit=crop',
            title: 'Grace and Forgiveness',
            speaker: 'Pastor Emily Davis',
            date: 'Nov 8, 2025'
        },
        {
            id: 4,
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&h=450&fit=crop',
            title: 'Hope for Tomorrow',
            speaker: 'Pastor John Smith',
            date: 'Nov 3, 2025'
        },
        {
            id: 5,
            image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&h=450&fit=crop',
            title: 'Living with Purpose',
            speaker: 'Pastor Sarah Johnson',
            date: 'Oct 27, 2025'
        }
    ]

    return (
        <section className="py-section" id="messages">
            <div className="max-w-7xl mx-auto px-6">
                <SectionHeader
                    title="Recent Messages"
                    subtitle="Catch up on our latest teachings and sermons"
                />

                {/* Horizontal Carousel with Scroll Snap */}
                <div className="relative">
                    <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
                        {messages.map((message) => (
                            <MessageCard key={message.id} {...message} />
                        ))}
                    </div>
                </div>

                {/* Browse All Button */}
                <div className="text-center mt-12">
                    <button className="px-8 py-3 rounded-full border border-text-secondary text-text-secondary font-medium hover:border-white hover:text-white transition-all">
                        Browse All Messages
                    </button>
                </div>
            </div>

            <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .snap-x {
          scroll-snap-type: x mandatory;
        }
        .snap-mandatory > * {
          scroll-snap-align: start;
        }
      `}</style>
        </section>
    )
}

export default RecentMessages
