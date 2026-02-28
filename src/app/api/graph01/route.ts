import { NextResponse } from 'next/server';
import { executeQuery } from '@/app/lib/db';


export async function GET() {
  try {
    const products = await executeQuery<{}>(
      'SELECT track AS Song, spotify_streams AS Spotify, youtube_views AS Youtube, tiktok_views AS Tiktok FROM spotify_most_streamed_2024 LIMIT 5;'
    );
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching products' }, { status: 500 });
  }
}