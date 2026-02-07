import Image from "next/image";

export default function Office() {
    return (
        <section id="office" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-serif text-primary mb-4">The Office</h2>
                    <p className="text-primary/70 text-lg max-w-2xl mx-auto">
                        A quiet, private space designed to feel calm and grounding.
                    </p>
                    <p className="text-primary font-medium mt-4">
                        123th Street 45 W, Santa Monica, CA 90401
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="relative h-[400px] w-full bg-stone-100 overflow-hidden">
                        <Image
                            src="/images/office-1.png"
                            alt="Therapy Office Seating"
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                    <div className="relative h-[400px] w-full bg-stone-100 overflow-hidden">
                        <Image
                            src="/images/office-2.png"
                            alt="Therapy Office Decor"
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
