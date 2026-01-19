import Link from "next/link";
import { auth } from "@/lib/auth";

export default async function Home() {
  const session = await auth();

  return (
    <div className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center p-8 text-center bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Track Your Health Journey <br />
          <span className="text-indigo-600">With BMI Tracker</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Easily calculate your Body Mass Index, track your weight history, and visualize your progress over time with our comprehensive dashboard.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          {session ? (
            <>
               <Link href="/dashboard" className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition duration-300">
                   Go to Dashboard
               </Link>
               <Link href="/calculator" className="px-8 py-3 bg-white text-indigo-600 font-semibold rounded-lg shadow-md border border-indigo-200 hover:bg-indigo-50 transition duration-300">
                  New Measurement
               </Link>
            </>
          ) : (
            <>
              <Link
                href="/register"
                className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition duration-300"
              >
                Get Started
              </Link>
              <Link
                href="/login"
                className="px-8 py-3 bg-white text-gray-700 font-semibold rounded-lg shadow-md border border-gray-200 hover:bg-gray-50 transition duration-300"
              >
                Log In
              </Link>
            </>
          )}
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-600 text-xl font-bold">1</div>
                <h3 className="text-lg font-semibold mb-2">Calculate BMI</h3>
                <p className="text-gray-500">Instant calculation based on your height and weight.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-600 text-xl font-bold">2</div>
                <h3 className="text-lg font-semibold mb-2">Track History</h3>
                <p className="text-gray-500">Save your records and view your history over time.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-600 text-xl font-bold">3</div>
                <h3 className="text-lg font-semibold mb-2">Visualize Trends</h3>
                <p className="text-gray-500">See your progress with interactive charts and reports.</p>
            </div>
        </div>
      </div>
    </div>
  );
}
