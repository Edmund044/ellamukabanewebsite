import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const emailAddress = typeof body.emailAddress === 'string' ? body.emailAddress.trim() : '';
    const phoneNumber = typeof body.phoneNumber === 'string' ? body.phoneNumber.trim() : '';
    const legalCategory = typeof body.legalCategory === 'string' ? body.legalCategory.trim() : '';
    const preferredDate = typeof body.preferredDate === 'string' ? body.preferredDate.trim() : '';
    const preferredTime = typeof body.preferredTime === 'string' ? body.preferredTime.trim() : '';
    const matterSummary = typeof body.matterSummary === 'string' ? body.matterSummary.trim() : '';

    if (
      !fullName ||
      !emailAddress ||
      !phoneNumber ||
      !legalCategory ||
      !preferredDate ||
      !preferredTime ||
      !matterSummary
    ) {
      return NextResponse.json(
        { error: 'Please complete all required consultation fields.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailAddress)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const digits = phoneNumber.replace(/\D/g, '');
    if (digits.length < 7) {
      return NextResponse.json(
        { error: 'Please provide a valid telephone or WhatsApp number.' },
        { status: 400 }
      );
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `EMA-2026-${randomCode}`;

    return NextResponse.json({
      success: true,
      referenceId,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: 'Unable to process consultation request. Please try again.' },
      { status: 500 }
    );
  }
}
