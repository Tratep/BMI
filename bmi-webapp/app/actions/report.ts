'use server'

import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { subDays, subMonths, subYears, startOfDay, endOfDay, format } from 'date-fns'

export async function getBmiHistory() {
  const session = await auth()
  if (!session?.user?.id) return []

  return await prisma.bmiRecord.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' },
  })
}

export async function getBmiStats() {
    const session = await auth()
    if (!session?.user?.id) return null
  
    const now = new Date()
    const userId = session.user.id

    // Fetch all records for aggregation
    const allRecords = await prisma.bmiRecord.findMany({
        where: { userId },
        orderBy: { createdAt: 'asc' }
    })

    if (allRecords.length === 0) return null

    const latest = allRecords[allRecords.length - 1]

    // Daily: Records created today
    const dailyRecords = allRecords.filter(r => 
        r.createdAt >= startOfDay(now) && r.createdAt <= endOfDay(now)
    )

    // Weekly: Last 7 days
    const weeklyStart = subDays(now, 7)
    const weeklyRecords = allRecords.filter(r => r.createdAt >= weeklyStart)
    
    // Monthly: Last 30 days (or this month)
    const monthlyStart = subMonths(now, 1)
    const monthlyRecords = allRecords.filter(r => r.createdAt >= monthlyStart)

    // Yearly: Last 12 months
    const yearlyStart = subYears(now, 1)
    const yearlyRecords = allRecords.filter(r => r.createdAt >= yearlyStart)

    return {
        latest,
        dailyCount: dailyRecords.length,
        weeklyAvgBmi: weeklyRecords.length > 0 ? (weeklyRecords.reduce((acc, cur) => acc + cur.bmi, 0) / weeklyRecords.length).toFixed(2) : 0,
        monthlyAvgBmi: monthlyRecords.length > 0 ? (monthlyRecords.reduce((acc, cur) => acc + cur.bmi, 0) / monthlyRecords.length).toFixed(2) : 0,
        yearlyAvgBmi: yearlyRecords.length > 0 ? (yearlyRecords.reduce((acc, cur) => acc + cur.bmi, 0) / yearlyRecords.length).toFixed(2) : 0,
        chartData: allRecords.map(r => ({
            date: format(r.createdAt, 'dd/MM/yyyy HH:mm'),
            bmi: r.bmi,
            weight: r.weight
        }))
    }
}
