import { NextResponse } from 'next/server'; // [cite: 74]
import { prisma } from '@/lib/prisma'; // [cite: 75]

export async function GET() { // [cite: 76]
  const items = await prisma.tag.findMany(); // [cite: 78]
  return NextResponse.json(items); // [cite: 79]
}

export async function POST(request: Request) { // [cite: 80]
  const body = await request.json(); // [cite: 80]
  const newItem = await prisma.tag.create({ // [cite: 81, 82]
    data: { // [cite: 83]
      tag_name: body.tag_name, // [cite: 86]
    },
  });
  return NextResponse.json(newItem, { status: 201 }); // [cite: 90]
}