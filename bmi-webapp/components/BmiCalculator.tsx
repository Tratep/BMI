'use client'

import { useState, useActionState, useEffect } from 'react'
import { saveBmiRecord, SaveBmiState } from '@/app/actions/bmi'

export default function BmiCalculator() {
  const [weight, setWeight] = useState<string>('')
  const [height, setHeight] = useState<string>('')
  const [bmi, setBmi] = useState<number | null>(null)
  const [category, setCategory] = useState<string>('')

  const initialState: SaveBmiState = { message: null, errors: {} }
  const [state, formAction, isPending] = useActionState(saveBmiRecord, initialState)

  // Real-time calculation
  useEffect(() => {
    if (weight && height) {
      const w = parseFloat(weight)
      const h = parseFloat(height) / 100 // convert cm to m

      if (w > 0 && h > 0) {
        const bmiValue = w / (h * h)
        setBmi(parseFloat(bmiValue.toFixed(2)))

        if (bmiValue < 18.5) setCategory('Underweight')
        else if (bmiValue < 25) setCategory('Normal')
        else if (bmiValue < 30) setCategory('Overweight')
        else setCategory('Obese')
      } else {
        setBmi(null)
        setCategory('')
      }
    } else {
      setBmi(null)
      setCategory('')
    }
  }, [weight, height])

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-md w-full mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">BMI Calculator</h2>
      
      <form action={formAction} className="space-y-4">
        <div>
          <label htmlFor="weight" className="block text-sm font-medium text-gray-700">Weight (kg)</label>
          <input
            type="number"
            id="weight"
            name="weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
            placeholder="e.g. 70"
            required
            step="0.1"
          />
        </div>

        <div>
          <label htmlFor="height" className="block text-sm font-medium text-gray-700">Height (cm)</label>
          <input
            type="number"
            id="height"
            name="height"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
            placeholder="e.g. 175"
            required
            step="0.1"
          />
        </div>

        {bmi !== null && (
          <div className="mt-4 p-4 bg-gray-50 rounded-md text-center">
            <p className="text-lg font-semibold text-gray-700">Your BMI: <span className="text-indigo-600">{bmi}</span></p>
            <p className={`text-sm font-medium mt-1 ${
              category === 'Normal' ? 'text-green-600' : 
              category === 'Overweight' ? 'text-yellow-600' : 
              category === 'Obese' ? 'text-red-600' : 'text-blue-600'
            }`}>
              Category: {category}
            </p>
          </div>
        )}

        {state.message && (
             <p className={`text-sm text-center ${state.message.includes('Success') ? 'text-green-600' : 'text-red-600'}`}>
                {state.message}
             </p>
        )}

        <button
          type="submit"
          disabled={isPending || bmi === null}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400"
        >
          {isPending ? 'Saving...' : 'Save Record'}
        </button>
      </form>
    </div>
  )
}
