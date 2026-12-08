import { NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import ContactMessage from "@/lib/models/ContactMessage"
import { isAdminAuthorized, rateLimited, tooManyRequests } from "@/lib/security"

export const dynamic = 'force-dynamic'

const ALLOWED_TYPES = ["recruteur", "startup", "partenariat", "autre"]


export async function POST(request: NextRequest) {
  try {
    if (rateLimited(request, "contact", 5, 10 * 60_000)) return tooManyRequests()
    const body = await request.json()
    const { name, email, company, type, subject, message } = body

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Name, email and message are required" },
        { status: 400 }
      )
    }

    const tooLong = String(name).length > 100 || String(email).length > 254 || String(company ?? "").length > 120 || String(subject ?? "").length > 200 || String(message).length > 5000
    if (tooLong || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
      return NextResponse.json({ success: false, error: "Invalid fields" }, { status: 400 })
    }

    const safeType = ALLOWED_TYPES.includes(type) ? type : "autre"

    await connectToDatabase()

    const created = await ContactMessage.create({
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      company: company ? String(company).trim() : "",
      type: safeType,
      subject: subject ? String(subject).trim() : "",
      message: String(message).trim(),
      status: "nouveau",
    })

    return NextResponse.json(
      { success: true, id: String(created._id) },
      { status: 201 }
    )
  } catch (error) {
    console.error("POST /api/contact error:", error)
    return NextResponse.json(
      { success: false, error: "Failed to save message" },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    if (rateLimited(request, "admin", 60, 15 * 60_000)) return tooManyRequests()
    if (!isAdminAuthorized(request)) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      )
    }

    await connectToDatabase()

    const { searchParams } = new URL(request.url)
    const typeFilter = searchParams.get("type")

    const query: Record<string, unknown> = {}
    if (typeFilter && ALLOWED_TYPES.includes(typeFilter)) {
      query.type = typeFilter
    }

    const messages = await ContactMessage.find(query).sort({ createdAt: -1 })

    return NextResponse.json({ success: true, messages })
  } catch (error) {
    console.error("GET /api/contact error:", error)
    return NextResponse.json(
      { success: false, error: "Failed to fetch messages" },
      { status: 500 }
    )
  }
}
