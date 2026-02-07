import Link from "next/link";

export default function CTA() {
    return (
        <section className="w-full bg-[#8E8D8A] py-24 px-6 text-center">
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-8">
                Get started today.
            </h2>
            <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light">
                Ready to take the first step towards a happier, healthier you?
                Contact me to book your first session. I look forward to starting this therapeutic journey with you.
            </p>

            <Link
                href="#contact"
                className="inline-block border border-white text-white px-8 py-3 text-sm tracking-widest uppercase hover:bg-white hover:text-[#8E8D8A] transition-colors duration-300"
            >
                Get In Touch <span className="ml-2">→</span>
            </Link>
        </section>
    );
}
