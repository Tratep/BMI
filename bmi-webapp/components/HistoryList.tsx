import { format } from 'date-fns'

type BmiRecord = {
  id: string
  weight: number
  height: number
  bmi: number
  category: string
  createdAt: Date
}

export default function HistoryList({ records }: { records: BmiRecord[] }) {
  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-md">
      <ul role="list" className="divide-y divide-gray-200">
        {records.length === 0 ? (
            <li className="px-4 py-4 sm:px-6 text-center text-gray-500">No records found.</li>
        ) : (
            records.map((record) => (
            <li key={record.id}>
                <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-indigo-600 truncate">
                    BMI: {record.bmi} ({record.category})
                    </p>
                    <div className="ml-2 flex-shrink-0 flex">
                    <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        {format(new Date(record.createdAt), 'dd MMM yyyy HH:mm')}
                    </p>
                    </div>
                </div>
                <div className="mt-2 sm:flex sm:justify-between">
                    <div className="sm:flex">
                    <p className="flex items-center text-sm text-gray-500">
                        Weight: {record.weight} kg
                    </p>
                    <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                        Height: {record.height} cm
                    </p>
                    </div>
                </div>
                </div>
            </li>
            ))
        )}
      </ul>
    </div>
  )
}
