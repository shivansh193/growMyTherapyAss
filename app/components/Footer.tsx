import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-secondary text-primary border-t border-primary/10 py-16">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">

                {/* Address / Brand */}
                <div className="space-y-4">
                    <h4 className="text-3xl font-serif text-primary">Lilac Template</h4>
                    <div className="text-primary font-medium leading-relaxed">
                        <p>123th Street 45 W</p>
                        <p>Santa Monica, CA 90401</p>
                    </div>
                </div>

                {/* Hours */}
                <div className="space-y-4">
                    <h5 className="text-2xl font-serif text-primary">Hours</h5>
                    <div className="text-primary/80 font-medium space-y-1">
                        <p>Monday – Friday</p>
                        <p>10am – 6pm</p>
                    </div>
                </div>

                {/* Find Links */}
                <div className="space-y-4">
                    <h5 className="text-2xl font-serif text-primary">Find</h5>
                    <nav className="flex flex-col space-y-2 text-primary font-medium underline decoration-primary/30 underline-offset-4 hover:decoration-primary/100">
                        <Link href="#home" className="hover:opacity-70 transition-opacity">Home</Link>
                        <Link href="#contact" className="hover:opacity-70 transition-opacity">Contact</Link>
                        <Link href="#blog" className="hover:opacity-70 transition-opacity">Blog</Link>
                    </nav>
                </div>
            </div>

            {/* Bottom Credits */}
            {/* The design doesn't show a copyright bar in the screenshot but it's good practice. I'll leave it minimal or remove if strictly matching screenshot. Screenshot 5 just shows columns. */}
            <div className="mt-16 pt-8 border-t border-primary/10 text-center text-xs text-primary/40">
                <p>&copy; {new Date().getFullYear()} Lilac Template. Created for Dr. Maya Reynolds.</p>
            </div>
        </footer>
    );
}
