export default function HomePage() {
  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center bg-cover bg-center text-white text-center"
      style={{ backgroundImage: "url('/background.jpg')" }}
    >
      <div className="bg-black/50 p-10 rounded-xl">
        <h1 className="text-5xl font-extrabold mb-4">Image Background 🖼️</h1>
        <p className="text-lg mb-6">
          A homepage with a full background image and overlay.
        </p>
        <a
          href="/contact"
          className="px-6 py-2 bg-yellow-500 rounded-lg hover:bg-yellow-600"
        >
          Contact Us
        </a>
      </div>
    </main>
  );
}
