import { NextResponse } from 'next/server';

// Simple example: forwards to WordPress REST endpoint or updates an in-memory map.
// For production, call a WP endpoint that updates post meta.

let likeCounts: Record<string, number> = {};

export async function POST(request: Request) {
  try {
    const { postId } = await request.json();
    if (!postId) return NextResponse.json({ error: 'postId required' }, { status: 400 });
    likeCounts[postId] = (likeCounts[postId] || 0) + 1;
    return NextResponse.json({ likes: likeCounts[postId] });
  } catch (err) {
    return NextResponse.json({ error: 'bad request' }, { status: 400 });
  }
}
