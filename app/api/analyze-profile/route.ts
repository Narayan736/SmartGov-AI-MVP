import { NextRequest, NextResponse } from 'next/server'
import { getGeminiModel } from '@/lib/gemini/client'
import { ANALYZE_PROFILE_PROMPT } from '@/lib/gemini/prompts'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { profile } = body

    if (!profile) {
      return NextResponse.json({ error: 'Profile is required' }, { status: 400 })
    }

    const model = getGeminiModel('gemini-1.5-flash')
    
    const prompt = `
      ${ANALYZE_PROFILE_PROMPT}

      PROFILE:
      ${JSON.stringify(profile, null, 2)}
    `

    const result = await model.generateContent(prompt)
    const text = result.response.text()

    return NextResponse.json({ summary: text })
  } catch (error: any) {
    console.error('Error analyzing profile:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
