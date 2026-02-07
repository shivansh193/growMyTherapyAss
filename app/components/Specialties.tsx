import Image from "next/image";

export default function Specialties() {
    const specialties = [
        {
            title: "Self-Esteem",
            description: "Building a strong sense of self-worth is key to living a fulfilled life. Let's work together to bolster your self-esteem.",
            image: "/images/hero-arch.png"
        },
        {
            title: "Relationships",
            description: "Navigating relationships can be complex. I'm here to guide you through these complexities to help you form healthier connections.",
            image: "/images/office-1.png"
        },
        {
            title: "Burnout",
            description: "Feeling overwhelmed by your career is more common than you think. Together, we'll identify strategies to manage and prevent burnout.",
            image: "/images/faq-flowers.png"
        }

    ];

    return (
        <section id="services" className="w-full bg-secondary py-24 px-6 md:px-12">
            <h2 className="text-4xl md:text-5xl font-serif text-center text-primary mb-16">
                My Specialties
            </h2>

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {specialties.map((item, index) => (
                    <div key={index} className="border border-primary/20 p-8 flex flex-col h-full bg-[#EAE6E1]/50">
                        <h3 className="text-xl font-bold text-primary mb-6">{item.title}</h3>
                        <p className="text-primary/80 mb-8 leading-relaxed flex-grow">
                            {item.description}
                        </p>
                        <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden mt-auto">
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
