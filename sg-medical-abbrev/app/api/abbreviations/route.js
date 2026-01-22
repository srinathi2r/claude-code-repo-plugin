import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function POST(request) {
  try {
    const newAbbreviation = await request.json()

    // Read current abbreviations
    const filePath = path.join(process.cwd(), 'data', 'abbreviations.json')
    const fileContents = fs.readFileSync(filePath, 'utf8')
    const abbreviations = JSON.parse(fileContents)

    // Check if abbreviation already exists
    const exists = abbreviations.find(a => a.id === newAbbreviation.id)
    if (exists) {
      return NextResponse.json(
        { error: 'Abbreviation with this ID already exists' },
        { status: 400 }
      )
    }

    // Add new abbreviation
    abbreviations.push(newAbbreviation)

    // Write back to file
    fs.writeFileSync(filePath, JSON.stringify(abbreviations, null, 2))

    return NextResponse.json({ success: true, abbreviation: newAbbreviation })
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), 'data', 'abbreviations.json')
    const fileContents = fs.readFileSync(filePath, 'utf8')
    const abbreviations = JSON.parse(fileContents)

    return NextResponse.json(abbreviations)
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}
