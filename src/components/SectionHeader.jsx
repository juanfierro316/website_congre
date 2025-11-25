// SectionHeader - reusable component for section titles
// Uses 28px semibold typography from design.json

function SectionHeader({ title, subtitle }) {
    return (
        <div className="text-center mb-12">
            <h2 className="text-section-title text-text-primary mb-2">
                {title}
            </h2>
            {subtitle && (
                <p className="text-body text-text-secondary">
                    {subtitle}
                </p>
            )}
        </div>
    )
}

export default SectionHeader
