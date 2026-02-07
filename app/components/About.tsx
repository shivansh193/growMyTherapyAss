import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <section id="about" className="w-full bg-secondary py-24 px-6 md:px-12 flex flex-col md:flex-row items-center gap-12 overflow-hidden">

            {/* Left: Content */}
            <div className="w-full md:w-1/2 space-y-8 flex flex-col items-center md:items-start text-center md:text-left">
                <h2 className="text-4xl md:text-6xl font-serif text-primary">
                    About Dr. Maya Reynolds, PsyD
                </h2>

                <div className="space-y-6 text-primary text-lg leading-relaxed max-w-xl">
                    <p>
                        I’m a licensed clinical psychologist based in Santa Monica, California, offering therapy for adults who feel overwhelmed by anxiety, stress, or the lingering effects of past experiences. Many of the people I work with are high-achieving, thoughtful, and self-aware—but internally feel exhausted, stuck in overthinking, or emotionally on edge.
                    </p>
                    <p>
                        My work often focuses on anxiety, panic, trauma, and burnout. I take a warm, collaborative, and grounded approach to therapy. Sessions are structured enough to feel supportive, while still leaving space for reflection and depth.
                    </p>
                    <p>
                        In addition to trauma and anxiety, I frequently support clients dealing with professional burnout, perfectionism, and high internal pressure.
                    </p>
                </div>

                <div className="pt-4">
                    <Link
                        href="#contact"
                        className="inline-flex items-center px-8 py-3 border border-primary text-primary text-sm tracking-widest uppercase hover:bg-primary hover:text-secondary transition-colors duration-300"
                    >
                        Read More <span className="ml-2">→</span>
                    </Link>
                </div>
            </div>

            {/* Right: Arch Image */}
            <div className="w-full md:w-1/2 flex justify-center md:justify-start md:pl-12 relative">
                <div className="relative w-[300px] h-[400px] md:w-[450px] md:h-[600px] rounded-t-[1000px] overflow-hidden">
                    <Image
                        src="/images/about-portrait.png"
                        alt="Dr. Maya Reynolds"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>

        </section>
    );
}
