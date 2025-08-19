export default function About() {
  return (
    <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-6">
      <div className="max-w-screen-lg text-gray-500 sm:text-lg dark:text-gray-400">
        <h2 className="mb-4 text-4xl tracking-tight font-bold text-gray-900 dark:text-white">
          About Expos
        </h2>
        <p className="mb-4 font-light">
          Expos is a modern web application built with Next.js, showcasing the latest features and
          best practices in web development.
        </p>
        <p className="mb-4 font-medium">
          Our platform leverages the power of React, TypeScript, and Tailwind CSS to deliver a fast,
          responsive, and user-friendly experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div>
            <h3 className="text-2xl font-bold dark:text-white mb-4">Our Mission</h3>
            <p className="mb-4">
              We aim to provide developers with a solid foundation for building modern web
              applications. Our code is clean, maintainable, and follows industry best practices.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold dark:text-white mb-4">Our Vision</h3>
            <p className="mb-4">
              We envision a web where applications are fast, accessible, and provide excellent user
              experiences across all devices and platforms.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-8">
          <h3 className="text-2xl font-bold dark:text-white mb-4">Technologies We Use</h3>
          <ul className="space-y-4 list-disc list-inside">
            <li>Next.js - React framework for production</li>
            <li>TypeScript - For type safety and better developer experience</li>
            <li>Tailwind CSS - Utility-first CSS framework</li>
            <li>ESLint - For code quality and consistency</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
