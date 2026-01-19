'use server'

import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { revalidatePath } from 'next/cache'

const BmiSchema = z.object({
  weight: z.coerce.number().min(1, "Weight must be greater than 0"),
  height: z.coerce.number().min(1, "Height must be greater than 0"),
  bmi: z.number(),
  category: z.string(),
})

export type SaveBmiState = {
  message?: string | null
  errors?: {
    weight?: string[]
    height?: string[]
  }
}

export async function saveBmiRecord(prevState: SaveBmiState, formData: FormData): Promise<SaveBmiState> {
  const session = await auth()
  
  if (!session?.user?.id) {
    return { message: "Unauthorized. Please login to save." }
  }

  const weight = formData.get('weight')
  const height = formData.get('height')
  
  // Recalculate BMI on server for safety
  const weightNum = Number(weight)
  const heightNum = Number(height)
  const heightInMeters = heightNum / 100
  const bmiValue = parseFloat((weightNum / (heightInMeters * heightInMeters)).toFixed(2))
  
  let category = ''
  if (bmiValue < 18.5) category = 'Underweight'
  else if (bmiValue < 25) category = 'Normal'
  else if (bmiValue < 30) category = 'Overweight'
  else category = 'Obese'

  const validatedFields = BmiSchema.safeParse({
    weight: weightNum,
    height: heightNum,
    bmi: bmiValue,
    category: category,
  })

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Invalid Input.",
    }
  }

  try {
    await prisma.bmiRecord.create({
      data: {
        userId: session.user.id,
        weight: validatedFields.data.weight,
        height: validatedFields.data.height,
        bmi: validatedFields.data.bmi,
        category: validatedFields.data.category,
      },
    })
    
    revalidatePath('/') // Refresh data if displayed on home/dashboard
    return { message: "BMI Record Saved Successfully!" }
  } catch (error) {
    return { message: "Database Error: Failed to Save Record." }
  }
}
