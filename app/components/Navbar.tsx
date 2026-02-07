import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="w-full bg-secondary/80 backdrop-blur-md sticky top-0 z-50 py-6">
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="font-serif text-3xl font-normal text-primary tracking-tight">
                    Dr. Maya Reynolds
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-12 text-primary text-lg font-medium">
                    <Link href="#blog" className="hover:opacity-70 transition-opacity">Blog</Link>
                    <Link href="#contact" className="hover:opacity-70 transition-opacity">Contact</Link>
                </div>

                {/* Mobile Menu Button - Keeping simple for now, can expand later if needed */}
                <button className="md:hidden text-primary">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>
        </nav>
    );
}
