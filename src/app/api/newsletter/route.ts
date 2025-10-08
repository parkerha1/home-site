import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const emailsFilePath = path.join(process.cwd(), 'data', 'emails.json');

// Ensure the data directory and file exist
function ensureEmailsFile() {
    const dataDir = path.join(process.cwd(), 'data');

    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }

    if (!fs.existsSync(emailsFilePath)) {
        fs.writeFileSync(emailsFilePath, JSON.stringify([]));
    }
}

function readEmails(): string[] {
    ensureEmailsFile();
    const data = fs.readFileSync(emailsFilePath, 'utf-8');
    return JSON.parse(data);
}

function writeEmails(emails: string[]) {
    ensureEmailsFile();
    fs.writeFileSync(emailsFilePath, JSON.stringify(emails, null, 2));
}

function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { email } = body;

        if (!email || !isValidEmail(email)) {
            return NextResponse.json(
                { error: 'Valid email is required' },
                { status: 400 }
            );
        }

        const emails = readEmails();

        // Check if email already exists
        if (emails.includes(email.toLowerCase())) {
            return NextResponse.json(
                { error: 'This email is already subscribed' },
                { status: 400 }
            );
        }

        // Add new email
        emails.push(email.toLowerCase());
        writeEmails(emails);

        return NextResponse.json({ success: true, message: 'Successfully subscribed!' });
    } catch {
        return NextResponse.json(
            { error: 'Something went wrong. Please try again.' },
            { status: 500 }
        );
    }
}

