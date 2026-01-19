'use server'

import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { redirect } from 'next/navigation'

const RegisterSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
})

export type RegisterState = {
  errors?: {
    email?: string[]
    password?: string[]
    name?: string[]
  }
  message?: string | null
}

export async function register(prevState: RegisterState, formData: FormData): Promise<RegisterState> {
  const email = formData.get('email')
  const password = formData.get('password')
  const name = formData.get('name')

  const validatedFields = RegisterSchema.safeParse({
    email,
    password,
    name,
  })

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Missing Fields. Failed to Register.",
    }
  }

  const { email: vEmail, password: vPassword, name: vName } = validatedFields.data

  try {
    const existingUser = await prisma.user.findUnique({
      where: { email: vEmail },
    })

    if (existingUser) {
      return {
        message: 'Email already exists',
      }
    }

    const hashedPassword = await bcrypt.hash(vPassword, 10)

    await prisma.user.create({
      data: {
        email: vEmail,
        password: hashedPassword,
        name: vName,
      },
    })
  } catch (error) {
    return {
      message: 'Database Error: Failed to Create User.',
    }
  }

  redirect('/login')
}
