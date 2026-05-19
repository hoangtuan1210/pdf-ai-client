import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function Register() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 flex items-center justify-center pt-16">
        <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm w-full max-w-md">
          <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">Create an Account</h1>
          <p className="text-gray-500 text-center mb-8">Register page placeholder.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
