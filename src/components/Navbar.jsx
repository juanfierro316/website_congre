// Navbar component - transparent overlay on hero section
// Follows design.json: logo left, nav links center, profile right

function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent">
            <div className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo Left */}
                    <div className="flex items-center">
                        <div className="text-2xl font-bold text-text-primary">
                            CHURCH
                        </div>
                    </div>

                    {/* Nav Links Center */}
                    <div className="hidden md:flex items-center space-x-8">
                        <a href="#messages" className="text-text-primary hover:text-accent-teal transition-colors">
                            Messages
                        </a>
                        <a href="#series" className="text-text-primary hover:text-accent-teal transition-colors">
                            Series
                        </a>
                        <a href="#about" className="text-text-primary hover:text-accent-teal transition-colors">
                            About
                        </a>
                        <a href="#contact" className="text-text-primary hover:text-accent-teal transition-colors">
                            Contact
                        </a>
                    </div>

                    {/* Profile/Settings Right */}
                    <div className="flex items-center">
                        <button className="w-10 h-10 rounded-full bg-bg-surface flex items-center justify-center hover:bg-opacity-80 transition-all">
                            <svg className="w-5 h-5 text-text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
