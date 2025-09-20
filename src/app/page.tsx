export default function Home() {
  return (
    <main className="min-h-screen grid md:grid-cols-2 gap-8 items-center bg-gray-200 px-12 py-10">
      {/* Text Section */}
      <div>
        <h1 className="text-6xl font-extrabold text-blue-700 mb-6">
          Start Here
        </h1>
        <p className="text-lg text-gray-800 leading-8">
          This is the homepage of the project.  
          A simple two-column design keeps everything clean.  
          The text explains the purpose, while the image on the side  
          adds a visual element to balance the layout.  
        </p>
      </div>

      {/* Image Section */}
      <div className="flex justify-center">
        <img
          src="/ansa.jpg"
          alt="Home Pic"
          width={260}
          height={260}
          className="rounded-xl border-4 border-blue-500 shadow-2xl"
        />
      </div>
    </main>
  );
}
