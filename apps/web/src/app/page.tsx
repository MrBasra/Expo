import Card from "@/components/Card";
import Hero from "@/components/Hero";

export default function Home() {
  const featuredItems = [
    {
      title: "Next.js 14",
      description:
        "The latest version of Next.js with improved performance and developer experience.",
      imageSrc: "/next.svg",
      link: "/features/nextjs",
    },
    {
      title: "Tailwind CSS",
      description: "A utility-first CSS framework for rapidly building custom user interfaces.",
      imageSrc: "/vercel.svg",
      link: "/features/tailwind",
    },
    {
      title: "TypeScript",
      description: "Strongly typed programming language that builds on JavaScript.",
      imageSrc: "/globe.svg",
      link: "/features/typescript",
    },
  ];

  return (
    <>
      <Hero />

      <section className="bg-white dark:bg-gray-900 py-8 md:py-16">
        <div className="max-w-screen-xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-center mb-8 dark:text-white">
            Featured Technologies
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredItems.map((item, index) => (
              <Card
                key={index}
                title={item.title}
                description={item.description}
                imageSrc={item.imageSrc}
                link={item.link}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 dark:bg-gray-800 py-8 md:py-16">
        <div className="max-w-screen-xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-extrabold mb-4 dark:text-white">Ready to Get Started?</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            Join thousands of developers building modern web applications.
          </p>
          <button className="bg-blue-700 hover:bg-blue-800 text-white font-medium rounded-lg text-lg px-5 py-2.5 text-center mr-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700">
            Get Started
          </button>
        </div>
      </section>
    </>
  );
}
