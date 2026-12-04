import { NextResponse } from 'next/server';

const RECIPIENT_EMAIL = 'aimchessacademy.official@gmail.com';

function escapeHtml(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      parentName,
      childName,
      email,
      phone,
      eventType,
      date,
      timeSlot,
      guests,
      package: pkg,
      coachingMode,
      country,
      message,
    } = body;

    const displayParent = parentName || name || 'Not specified';
    const displayChild = childName || 'Not specified';
    const displayAge = guests || 'Not specified';
    const displayPhone = phone || 'Not specified';
    const displayEmail = email || 'Not provided';
    const displayLevel = pkg || 'Beginner';
    const displayMode = coachingMode || 'Online';
    const displayCountry = country || 'India';
    const displayBatch = timeSlot || 'Flexible';
    const displayDate = date || new Date().toISOString().split('T')[0];

    console.log('[AIM Chess Academy Demo Booking Enquiry]', {
      parentName: displayParent,
      childName: displayChild,
      email: displayEmail,
      phone: displayPhone,
      eventType,
      date: displayDate,
      timeSlot: displayBatch,
      childAge: displayAge,
      level: displayLevel,
      coachingMode: displayMode,
      country: displayCountry,
      message,
      receivedAt: new Date().toISOString(),
    });

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('RESEND_API_KEY is not configured');
      return NextResponse.json(
        { success: false, message: 'Email service is not configured.' },
        { status: 500 }
      );
    }

    const { Resend } = await import('resend');
    const resend = new Resend(apiKey);

    const subjectName = childName || parentName || name || 'New Student';
    const htmlContent = `
      <div style="font-family: sans-serif; padding: 20px; color: #042047; border: 2px solid #00aeef; border-radius: 12px; max-width: 600px;">
        <h2 style="color: #042047; margin-top: 0; border-bottom: 2px solid #ffe80a; padding-bottom: 8px;">
          ♟️ New AIM Chess Academy Enquiry
        </h2>
        <p><strong>Parent / Guardian:</strong> ${escapeHtml(displayParent)}</p>
        <p><strong>Child's Name:</strong> ${escapeHtml(displayChild)}</p>
        <p><strong>Child's Age:</strong> ${escapeHtml(displayAge)}</p>
        <p><strong>WhatsApp / Mobile:</strong> ${escapeHtml(displayPhone)}</p>
        <p><strong>Email:</strong> ${escapeHtml(displayEmail)}</p>
        <p><strong>Playing Level:</strong> ${escapeHtml(displayLevel)}</p>
        <p><strong>Coaching Preference:</strong> ${escapeHtml(displayMode)}</p>
        <p><strong>Country:</strong> ${escapeHtml(displayCountry)}</p>
        <p><strong>Preferred Batch:</strong> ${escapeHtml(displayBatch)}</p>
        <p><strong>Requested Date:</strong> ${escapeHtml(displayDate)}</p>
        ${eventType ? `<p><strong>Source / Details:</strong> ${escapeHtml(eventType)}</p>` : ''}
        ${
          message
            ? `
          <div style="margin-top: 15px; padding: 12px; background-color: #f1f5f9; border-left: 4px solid #00aeef; border-radius: 4px;">
            <strong>Notes / Experience:</strong><br/>
            <p style="white-space: pre-wrap; margin-top: 4px;">${escapeHtml(message)}</p>
          </div>
        `
            : ''
        }
      </div>
    `;

    const validReplyTo =
      typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ? email.trim()
        : undefined;

    const primaryFrom =
      process.env.RESEND_FROM_EMAIL || 'AIM Chess Academy <onboarding@resend.dev>';

    let sendResult = await resend.emails.send({
      from: primaryFrom,
      to: [RECIPIENT_EMAIL],
      subject: `New Free Demo Booking: ${subjectName} (${displayMode})`,
      ...(validReplyTo ? { replyTo: validReplyTo } : {}),
      html: htmlContent,
    });

    // Fallback to Resend's default sender if a custom RESEND_FROM_EMAIL domain isn't verified yet
    if (sendResult.error && primaryFrom !== 'AIM Chess Academy <onboarding@resend.dev>') {
      console.warn('Primary sender failed, retrying with onboarding@resend.dev:', sendResult.error);
      sendResult = await resend.emails.send({
        from: 'AIM Chess Academy <onboarding@resend.dev>',
        to: [RECIPIENT_EMAIL],
        subject: `New Free Demo Booking: ${subjectName} (${displayMode})`,
        ...(validReplyTo ? { replyTo: validReplyTo } : {}),
        html: htmlContent,
      });
    }

    if (sendResult.error) {
      console.error('Resend API error:', sendResult.error);
      return NextResponse.json(
        { success: false, message: 'Failed to send email notification.', error: sendResult.error },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      emailId: sendResult.data?.id,
      message: 'Demo class request received successfully. Our FIDE coach will contact you within 24 hours.',
    });
  } catch (err) {
    console.error('Enquiries API Error:', err);
    return NextResponse.json(
      { success: false, message: 'Failed to process enquiry.' },
      { status: 500 }
    );
  }
}
