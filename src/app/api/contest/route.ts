import { NextResponse } from 'next/server';
import { currentContest } from '@/lib/data';

export async function GET() {
  return NextResponse.json({
    contest: currentContest,
  });
}
