import Image from "next/image";

export default function Services() {
  const services = [
    {
      title: "Web Development",
      description: "We build modern, responsive web applications using the latest technologies.",
      icon: "/next.svg",
    },
    {
      title: "UI/UX Design",
      description: "Create beautiful, intuitive interfaces that users love.",
      icon: "/vercel.svg",
    },
    {
      title: "API Integration",
      description: "Connect your application to third-party services and data sources.",
      icon: "/globe.svg",
    },
    {
      title: "Performance Optimization",
      description: "Speed up your application and improve user experience.",
      icon: "/file.svg",
    },
  ];

  return (
    <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
      <div className="mx-auto max-w-screen-md text-center mb-8 lg:mb-12">
        <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white">
          Our Services
        </h2>
        <p className="mb-5 font-light text-gray-500 sm:text-xl dark:text-gray-400">
          We focus on delivering high-quality web solutions that help businesses grow and succeed in
          the digital world.
        </p>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => (
          <div
            key={index}
            className="p-6 bg-white rounded-lg border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700"
          >
            <div className="flex justify-center items-center mb-4 w-10 h-10 rounded-full bg-blue-100 lg:h-12 lg:w-12 dark:bg-blue-900">
              <Image
                src={service.icon}
                alt={service.title}
                width={24}
                height={24}
                className="dark:invert"
              />
            </div>
            <h3 className="mb-2 text-xl font-bold dark:text-white">{service.title}</h3>
            <p className="text-gray-500 dark:text-gray-400">{service.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
        <h3 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
          Need a custom solution?
        </h3>
        <p className="mb-6 text-gray-500 dark:text-gray-400">
          We offer tailored services to meet your specific requirements. Contact us to discuss your
          project.
        </p>
        <button className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
          Contact Us
          <svg
            className="w-3.5 h-3.5 ml-2"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 10"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 5h12m0 0L9 1m4 4L9 9"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
