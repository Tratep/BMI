import BmiCalculator from '@/components/BmiCalculator'
import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function CalculatorPage() {
  const session = await auth()

  if (!session) {
    redirect('/login')
  }

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">BMI Calculator</h1>
          <p className="mt-2 text-gray-600">Calculate your Body Mass Index and save it to your history.</p>
        </div>
        
        <BmiCalculator />
      </div>
    </div>
  )
}
