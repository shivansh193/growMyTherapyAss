import Image from "next/image";
import Link from "next/link";

export default function Hero() {
    return (
        <section id="home" className="w-full bg-secondary min-h-[calc(100vh-80px)] flex flex-col md:flex-row items-center justify-center px-6 md:px-12 py-12 md:py-0 overflow-hidden">

            {/* Left: Arch Image */}
            <div className="w-full md:w-1/2 flex justify-center md:justify-end md:pr-12 relative">
                <div className="relative w-[300px] h-[400px] md:w-[450px] md:h-[600px] rounded-t-[1000px] overflow-hidden">
                    <Image
                        src="/images/hero-arch.png"
                        alt="Woman holding flowers"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
            </div>

            {/* Right: Content */}
            <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left space-y-8 mt-12 md:mt-0">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-primary leading-[1.1]">
                    Live your life <br />
                    in full bloom
                </h1>

                <p className="text-lg md:text-xl text-primary font-medium tracking-wide">
                    Therapy for High-Achievers in Santa Monica, CA
                </p>

                <div>
                    <Link
                        href="#contact"
                        className="inline-flex items-center px-8 py-3 border border-primary text-primary text-sm tracking-widest uppercase hover:bg-primary hover:text-secondary transition-colors duration-300"
                    >
                        Connect with me <span className="ml-2">→</span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
