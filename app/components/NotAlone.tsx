import Image from "next/image";

export default function NotAlone() {
    return (
        <section className="w-full flex flex-col md:flex-row min-h-[600px]">

            {/* Left Image (Mobile: Top) */}
            <div className="w-full md:w-1/2 relative min-h-[400px]">
                <Image
                    src="/images/faq-flowers.png"
                    alt="Dried flowers aesthetic representing peace"
                    fill
                    className="object-cover"
                />
            </div>

            {/* Right Content (Mobile: Bottom) */}
            <div className="w-full md:w-1/2 bg-[#C9C4D4] p-12 md:p-24 flex flex-col justify-center">
                <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4 leading-tight">
                    You don't have to do this <br />
                    all <span className="italic">alone</span>.
                </h2>

                <p className="text-primary py-6">
                    If you are facing any of these, there's hope:
                </p>

                <ul className="space-y-4 text-primary leading-relaxed list-disc list-outside pl-5 marker:text-primary/50">
                    <li>Persistent feelings of sadness or hopelessness</li>
                    <li>Trouble focusing or making decisions</li>
                    <li>Difficulty maintaining relationships</li>
                    <li>Feeling constantly exhausted or unmotivated</li>
                    <li>A pervasive sense of being overwhelmed</li>
                </ul>

                <p className="mt-8 text-primary leading-relaxed">
                    With empathy and guidance, we'll work together to navigate the challenges life throws your way.
                </p>
            </div>
        </section>
    );
}
