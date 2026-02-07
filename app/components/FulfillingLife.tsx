import Image from "next/image";
import Link from "next/link";

export default function FulfillingLife() {
    return (
        <section className="w-full bg-[#EAE6E1] py-24 px-6">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">

                {/* Left: Text Content */}
                <div className="w-full md:w-1/2 space-y-8">
                    <h2 className="text-4xl md:text-6xl font-serif text-primary">
                        Live a fulfilling life.
                    </h2>
                    <div className="space-y-6 text-primary text-lg leading-relaxed">
                        <p>
                            Life can be challenging—especially when you're trying to balance your personal and professional life.
                        </p>
                        <p>
                            It's easy to feel like you're alone in facing these challenges, but I want you to know that I'm here to help.
                        </p>
                    </div>

                    <div className="pt-4 border-t border-primary/30 w-full">
                        <Link href="#contact" className="text-sm font-light tracking-widest uppercase hover:opacity-70 flex items-center gap-2 mt-8">
                            Get In Touch <span className="text-lg">→</span>
                        </Link>
                    </div>
                </div>

                {/* Right: Image Collage */}
                <div className="w-full md:w-1/2 relative h-[500px] md:h-[600px] w-full">
                    <Image
                        src="/images/office-2.png"
                        alt="Calm therapy office detail"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>
        </section>
    );
}
