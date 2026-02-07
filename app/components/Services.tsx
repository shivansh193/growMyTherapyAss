import { Brain, Sun, Feather } from 'lucide-react';

const services = [
    {
        title: "Anxiety & Burnout",
        description: "For the \"high-functioning\" professional dealing with constant worry, panic, and internal tension. Find strategies to unhook from stress and reclaim your peace.",
        icon: Brain,
    },
    {
        title: "Trauma & EMDR",
        description: "Healing single-incident or complex trauma using evidence-based methods like EMDR to regulate the nervous system and process past experiences safely.",
        icon: Feather, // Using Feather for lightness/healing
    },
    {
        title: "High-Achiever Support",
        description: "For entrepreneurs and creatives navigating perfectionism, professional burnout, and the pressure to perform. Learn to succeed without sacrificing your well-being.",
        icon: Sun,
    },
];

export default function Services() {
    return (
        <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-4">Clinical Services</h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                    Specialized support for those who carry a lot, offering a path back to yourself.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
                {services.map((service, index) => (
                    <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow duration-300">
                        <div className="w-14 h-14 bg-stone-100 rounded-full flex items-center justify-center mb-6 text-slate-700">
                            <service.icon size={28} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-2xl font-serif font-semibold text-slate-800 mb-4">{service.title}</h3>
                        <p className="text-slate-600 leading-relaxed">
                            {service.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
