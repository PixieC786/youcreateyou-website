import { NextResponse } from 'next/server'

// Free-sample readers → MailerLite "Sample readers" group, whose automation
// delivers Transmission Two and the follow-up sequence (same group zirkaray.com uses).
export async function POST(req: Request) {
  const { email } = await req.json()

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
  }

  const apiKey = process.env.MAILERLITE_API_KEY
  const groupId = process.env.MAILERLITE_SAMPLE_GROUP_ID
  // Without the group the reader would be added but never receive Transmission Two.
  if (!apiKey || !groupId) {
    return NextResponse.json({ error: 'Not configured' }, { status: 500 })
  }

  const res = await fetch('https://connect.mailerlite.com/api/subscribers', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ email, groups: [groupId] }),
  })

  if (res.status !== 200 && res.status !== 201) {
    return NextResponse.json({ error: 'Subscription failed' }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
