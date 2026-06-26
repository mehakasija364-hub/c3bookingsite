/**
 * submitBooking.js
 *
 * Sends booking data via two channels:
 *   1. EmailJS  → sends email to mailc3studio@gmail.com
 *   2. FormSubmit (Google Sheets via Apps Script OR direct sheet endpoint)
 *
 * HOW TO CONFIGURE EMAILJS (free, takes 5 minutes):
 * ─────────────────────────────────────────────────
 * 1. Go to https://www.emailjs.com/ and create a free account
 * 2. Add an Email Service (Gmail → connect mailc3studio@gmail.com)
 * 3. Create an Email Template with these variables:
 *      {{from_name}}, {{from_email}}, {{from_phone}},
 *      {{budget}}, {{quantity}}, {{event_date}},
 *      {{occasion}}, {{location}}, {{submitted_at}},
 *      {{browser}}, {{device}}
 * 4. Copy your Public Key, Service ID, Template ID
 * 5. Create a .env file in the project root:
 *
 *      VITE_EMAILJS_PUBLIC_KEY=your_public_key
 *      VITE_EMAILJS_SERVICE_ID=your_service_id
 *      VITE_EMAILJS_TEMPLATE_ID=your_template_id
 *
 * HOW TO CONFIGURE GOOGLE SHEETS (optional, for database):
 * ─────────────────────────────────────────────────────────
 * 1. Create a Google Sheet with headers:
 *    Name | Phone | Email | Budget | Quantity | Event Date | Occasion | Location | Submitted At
 * 2. Go to Extensions → Apps Script
 * 3. Paste the script from /GOOGLE_APPS_SCRIPT.js and deploy as Web App
 * 4. Copy the Web App URL and add to .env:
 *
 *      VITE_GOOGLE_SHEET_URL=your_web_app_url
 *
 * Without .env values, the form still works (graceful fallback with console logs).
 */

const BUDGET_LABELS = {
  'starter': 'Starting from ₹350',
  '350-500': '₹350 – ₹500',
  '500-700': '₹500 – ₹700',
  '700-1000': '₹700 – ₹1000',
  '1000-1500': '₹1000 – ₹1500',
  '1500-2500': '₹1500 – ₹2500',
  '2500+': 'Above ₹2500',
}
const OCCASION_LABELS = {
  birthday: 'Birthday',
  wedding: 'Wedding',
  kids: 'Kids',
  festival: 'Festival',
  bulk: 'Bulk Orders',
  corporate: 'Corporate',
}

function formatDate(date) {
  if (!date) return 'Not specified'
  const d = date instanceof Date ? date : new Date(date)
  return d.toLocaleDateString('en-IN', { weekday: 'short', year: 'numeric', month: 'long', day: 'numeric' })
}

function getDeviceInfo() {
  const ua = navigator.userAgent
  const isMobile = /Mobi|Android/i.test(ua)
  return {
    browser: ua.substring(0, 80),
    device: isMobile ? 'Mobile' : 'Desktop',
  }
}

export async function submitBooking(data) {
  const { browser, device } = getDeviceInfo()
  const submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })

  const payload = {
    from_name: data.name,
    from_email: data.email,
    from_phone: data.phone,
    budget: BUDGET_LABELS[data.budget] || data.budget,
    quantity: `${data.quantity} Hamper${data.quantity > 1 ? 's' : ''}`,
    event_date: formatDate(data.eventDate),
    occasion: OCCASION_LABELS[data.occasion] || data.occasion,
    location: data.location,
    submitted_at: submittedAt,
    browser,
    device,
  }

  const results = await Promise.allSettled([
    sendViaEmailJS(payload),
    sendToGoogleSheets(payload),
  ])

  results.forEach((r, i) => {
    const name = i === 0 ? 'EmailJS' : 'Google Sheets'
    if (r.status === 'fulfilled') {
      console.log(`✅ ${name}: Success`)
    } else {
      console.warn(`⚠️ ${name}: Failed —`, r.reason?.message || r.reason)
    }
  })
}

async function sendViaEmailJS(payload) {
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID

  if (!publicKey || publicKey === 'YOUR_EMAILJS_PUBLIC_KEY') {
    console.warn('EmailJS not configured — skipping email send. See submitBooking.js for setup instructions.')
    return
  }

  const { default: emailjs } = await import('@emailjs/browser')
  const response = await emailjs.send(serviceId, templateId, payload, publicKey)
  return response
}

async function sendToGoogleSheets(payload) {
  const sheetUrl = import.meta.env.VITE_GOOGLE_SHEET_URL

  if (!sheetUrl || sheetUrl === 'YOUR_GOOGLE_SHEET_URL') {
    console.warn('Google Sheets not configured — skipping sheet save. See submitBooking.js for setup instructions.')
    return
  }

  const response = await fetch(sheetUrl, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return response
}
