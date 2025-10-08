import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const likesFilePath = path.join(process.cwd(), 'data', 'likes.json');

// Ensure the data directory and file exist
function ensureLikesFile() {
    const dataDir = path.join(process.cwd(), 'data');

    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }

    if (!fs.existsSync(likesFilePath)) {
        fs.writeFileSync(likesFilePath, JSON.stringify({}));
    }
}

function readLikes(): Record<string, number> {
    ensureLikesFile();
    const data = fs.readFileSync(likesFilePath, 'utf-8');
    return JSON.parse(data);
}

function writeLikes(likes: Record<string, number>) {
    ensureLikesFile();
    fs.writeFileSync(likesFilePath, JSON.stringify(likes, null, 2));
}

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const slug = searchParams.get('slug');

    if (!slug) {
        return NextResponse.json({ error: 'Slug is required' }, { status: 400 });
    }

    const likes = readLikes();
    return NextResponse.json({ likes: likes[slug] || 0 });
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { slug } = body;

        if (!slug) {
            return NextResponse.json({ error: 'Slug is required' }, { status: 400 });
        }

        const likes = readLikes();
        likes[slug] = (likes[slug] || 0) + 1;
        writeLikes(likes);

        return NextResponse.json({ likes: likes[slug] });
    } catch {
        return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }
}

