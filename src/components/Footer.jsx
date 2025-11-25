// Footer component - simple footer with dark surface background

function Footer() {
    return (
        <footer className="bg-bg-surface py-12 mt-section">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* About */}
                    <div>
                        <h4 className="text-lg font-semibold text-text-primary mb-4">About</h4>
                        <p className="text-text-secondary text-sm">
                            Join us every Sunday as we explore faith, community, and purpose together.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold text-text-primary mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#messages" className="text-text-secondary hover:text-accent-teal transition-colors">Messages</a></li>
                            <li><a href="#series" className="text-text-secondary hover:text-accent-teal transition-colors">Series</a></li>
                            <li><a href="#about" className="text-text-secondary hover:text-accent-teal transition-colors">About Us</a></li>
                            <li><a href="#contact" className="text-text-secondary hover:text-accent-teal transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <h4 className="text-lg font-semibold text-text-primary mb-4">Connect</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-bg-main flex items-center justify-center hover:bg-accent-teal transition-all">
                                <span className="text-text-primary">f</span>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-bg-main flex items-center justify-center hover:bg-accent-teal transition-all">
                                <span className="text-text-primary">t</span>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-bg-main flex items-center justify-center hover:bg-accent-teal transition-all">
                                <span className="text-text-primary">i</span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-bg-main pt-8">
                    <p className="text-center text-text-secondary text-sm">
                        © 2025 Church Media. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
