import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { getBmiHistory, getBmiStats } from '@/app/actions/report'
import BmiTrendChart from '@/components/BmiTrendChart'
import HistoryList from '@/components/HistoryList'

export default async function DashboardPage() {
  const session = await auth()

  if (!session) {
    redirect('/login')
  }

  const history = await getBmiHistory()
  const stats = await getBmiStats()

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <div className="space-x-4">
                <Link href="/calculator" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">
                    New Measurement
                </Link>
            </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                <dt className="text-sm font-medium text-gray-500 truncate">Latest BMI</dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">{stats?.latest?.bmi || '-'}</dd>
                <dd className={`mt-1 text-sm font-medium ${
                    stats?.latest?.category === 'Normal' ? 'text-green-600' : 'text-yellow-600'
                }`}>
                    {stats?.latest?.category || 'No Data'}
                </dd>
                </div>
            </div>
            <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                <dt className="text-sm font-medium text-gray-500 truncate">Weekly Average</dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">{stats?.weeklyAvgBmi || '-'}</dd>
                </div>
            </div>
            <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                <dt className="text-sm font-medium text-gray-500 truncate">Monthly Average</dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">{stats?.monthlyAvgBmi || '-'}</dd>
                </div>
            </div>
            <div className="bg-white overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                <dt className="text-sm font-medium text-gray-500 truncate">Yearly Average</dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">{stats?.yearlyAvgBmi || '-'}</dd>
                </div>
            </div>
        </div>

        {/* Chart */}
        {stats?.chartData && stats.chartData.length > 0 && (
            <div className="mb-8">
                <BmiTrendChart data={stats.chartData} />
            </div>
        )}

        {/* History List */}
        <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent History</h2>
            <HistoryList records={history} />
        </div>
      </div>
    </div>
  )
}
