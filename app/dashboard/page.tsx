import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>
        <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm h-96 flex items-center justify-center">
          <p className="text-gray-500">Welcome to your dashboard. This is a placeholder.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
