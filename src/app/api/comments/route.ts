import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { postId, name, email, message } = await request.json();
    if (!postId || !name || !email || !message) {
      return NextResponse.json({ error: 'missing fields' }, { status: 400 });
    }

    // Forward to WordPress REST API if available. This example uses a placeholder.
    // Implementers should replace with actual WP endpoint and authentication if needed.
    // Example using REST endpoint: POST /wp/v2/comments { post: postId, author_name: name, author_email: email, content: message }

    const WP_REST = process.env.WORDPRESS_URL;
    if (WP_REST) {
      try {
        const res = await fetch(`${WP_REST}wp-json/wp/v2/comments`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ post: postId, author_name: name, author_email: email, content: message }),
        });
        const json = await res.json();
        return NextResponse.json({ success: true, comment: json });
      } catch (err) {
        return NextResponse.json({ error: 'forward failed' }, { status: 502 });
      }
    }

    // Fallback: return the comment as if saved.
    return NextResponse.json({ success: true, comment: { id: 'tmp-' + Date.now(), content: message, date: new Date().toISOString(), author_name: name } });
  } catch (err) {
    return NextResponse.json({ error: 'bad request' }, { status: 400 });
  }
}
