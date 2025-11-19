import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { deviceModel, condition, quotedValue, userEmail, userPhone } = body;

        if (!deviceModel || !condition || !userEmail || !userPhone) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const lead = await prisma.lead.create({
            data: {
                deviceModel,
                condition,
                quotedValue: parseFloat(quotedValue),
                userEmail,
                userPhone,
            },
        });

        return NextResponse.json({ success: true, lead });
    } catch (error) {
        console.error('Error creating lead:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
