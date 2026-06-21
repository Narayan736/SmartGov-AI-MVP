import { NextRequest, NextResponse } from 'next/server'
import { getGeminiModel } from '@/lib/gemini/client'
import { OPTIMIZE_SCHEMES_PROMPT } from '@/lib/gemini/prompts'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { profile, schemes, uploadedDocuments } = body

    // 1. Strict Validation at the top
    if (!profile || typeof profile !== 'object' || Object.keys(profile).length === 0) {
      return NextResponse.json({ error: 'Valid profile object is required' }, { status: 400 })
    }

    if (!schemes || !Array.isArray(schemes) || schemes.length === 0) {
      return NextResponse.json({ error: 'Valid schemes array is required' }, { status: 400 })
    }

    const model = getGeminiModel('gemini-2.5-flash')
    
    const prompt = `
      ${OPTIMIZE_SCHEMES_PROMPT}

      CRITICAL DATABASE RULE: For the 'recommended_scheme_ids' array in your JSON response, you MUST extract and use the exact 'id' field (the long UUID string) from the objects provided in the AVAILABLE SCHEMES list. NEVER invent IDs, and NEVER use simple integers like 1 or 2. If you do not use the exact UUID strings, the SQL database will crash.

      PROFILE:
      ${JSON.stringify(profile, null, 2)}

      AVAILABLE SCHEMES:
      ${JSON.stringify(schemes, null, 2)}

      UPLOADED DOCUMENTS:
      ${JSON.stringify(uploadedDocuments || [], null, 2)}
    `

    const result = await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0,
        }
    })
    
    const text = result.response.text()
    
    // 2. Fallback State & Strict JSON parsing
    try {
      const json = JSON.parse(text)
      return NextResponse.json(json)
    } catch (parseError) {
      console.error('Failed to parse Gemini JSON response:', parseError)
      console.log('Raw text received:', text)
      
      // Return safe default values instead of crashing the frontend
      return NextResponse.json({
        recommended_scheme_ids: [],
        synergy_explanation: "We couldn't generate a personalized synergy right now due to a processing error. Please try again or browse the Scheme Explorer.",
        updated_readiness_score: 0,
        total_financial_benefit: 0,
        actionable_next_steps: ["Browse the Scheme Explorer manually", "Ensure your profile is fully complete"]
      })
    }

  } catch (error: any) {
    console.error('Error optimizing schemes:', error)
    
    // Global fallback for any overarching failure
    return NextResponse.json({
        recommended_scheme_ids: [],
        synergy_explanation: "Our AI engine is currently unavailable. Please review the manual scheme list.",
        updated_readiness_score: 0,
        total_financial_benefit: 0,
        actionable_next_steps: ["Check back later when the system is stable."]
    })
  }
}
