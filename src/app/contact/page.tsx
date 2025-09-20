export default function Contact() {
  return (
    <div className="min-h-screen grid md:grid-cols-2 gap-8 items-center bg-yellow-200 px-12 py-10">
      {/* Text Section */}
      <div>
        <h1 className="text-5xl font-bold text-yellow-900 mb-6">Contact Info</h1>
        <p className="text-lg text-gray-800 leading-8">
          This page gives ways to get in touch.  
          Keeping the layout familiar makes the design easy to use.  
          Each page is built with the same structure,  
          but small styling changes give it a new look.  
        </p>
      </div>

      {/* Image Section */}
      <div className="flex justify-center">
        <img
          src="/ansa.jpg"
          alt="Contact Pic"
          width={260}
          height={260}
          className="rounded-2xl border-4 border-yellow-600 shadow-xl"
        />
      </div>
    </div>
  );
}
