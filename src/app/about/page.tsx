export default function AboutPage() {
  return (
    <section className="min-h-screen grid md:grid-cols-2 gap-8 items-center bg-green-200 px-12 py-10">
      {/* Image Section */}
      <div className="flex justify-center">
        <img
          src="/ansa.jpg"
          alt="About Pic"
          width={260}
          height={260}
          className="rounded-lg border-4 border-green-700 shadow-lg"
        />
      </div>

      {/* Text Section */}
      <div>
        <h2 className="text-5xl font-semibold text-green-900 mb-6">
          About Section
        </h2>
        <p className="text-lg text-gray-900 leading-8">
          This page describes what the project is about.  
          It uses the same two-column pattern but changes colors and styles.  
          The idea is to show how consistent design improves readability  
          while small differences make each page unique.  
        </p>
      </div>
    </section>
  );
}
