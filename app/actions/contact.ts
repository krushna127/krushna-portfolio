'use server'

import { Resend } from 'resend'
import { z } from 'zod'
import { PROFILE } from '@/lib/data'

const ContactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(100, 'Name is too long.'),
  email: z.string().trim().email('Please enter a valid email address.').max(200),
  subject: z.string().trim().min(3, 'Please add a subject.').max(150, 'Subject is too long.'),
  message: z
    .string()
    .trim()
    .min(10, 'Message should be at least 10 characters.')
    .max(5000, 'Message is too long.'),
  // Honeypot: real users never fill this hidden field.
  company: z.string().max(0).optional().or(z.literal('')),
})

export type ContactState = {
  status: 'idle' | 'success' | 'error'
  message: string
  fieldErrors?: Partial<Record<'name' | 'email' | 'subject' | 'message', string>>
  values?: Partial<Record<'name' | 'email' | 'subject' | 'message', string>>
}

function escapeHtml(input: string) {
  return input.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}

export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const str = (k: string) => (typeof formData.get(k) === 'string' ? String(formData.get(k)).slice(0, 5000) : '')
  const values = { name: str('name'), email: str('email'), subject: str('subject'), message: str('message') }
  const parsed = ContactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message'),
    company: formData.get('company') ?? '',
  })

  if (!parsed.success) {
    const fieldErrors: ContactState['fieldErrors'] = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof NonNullable<ContactState['fieldErrors']>
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message
    }
    return { status: 'error', message: 'Please fix the highlighted fields.', fieldErrors, values }
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return {
      status: 'error',
      message: `The email service isn't configured yet. Please email me directly at ${PROFILE.email}.`,
      values,
    }
  }

  const { name, email, subject, message } = parsed.data
  const resend = new Resend(apiKey)

  try {
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
      to: process.env.CONTACT_TO_EMAIL || PROFILE.email,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `<p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    })
    if (error) throw new Error(error.message)
    return { status: 'success', message: "Thanks for reaching out! Your message was sent and I'll reply soon." }
  } catch (err) {
    console.error('Contact form send failed:', err)
    return {
      status: 'error',
      message: `Something went wrong sending your message. Please try again or email ${PROFILE.email}.`,
      values,
    }
  }
}
