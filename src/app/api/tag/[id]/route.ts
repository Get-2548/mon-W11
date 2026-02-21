import { NextResponse } from 'next/server'; // [cite: 93]
import { prisma } from '@/lib/prisma'; // [cite: 94]

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) { // [cite: 95, 96]
  const id = (await params).id; // [cite: 96]
  const item = await prisma.tag.findFirst({ // [cite: 97]
    where: { id: Number(id) } // [cite: 98]
  });
  return NextResponse.json(item); // [cite: 100]
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) { // [cite: 102, 103]
  const body = await request.json(); // [cite: 104]
  const id = (await params).id; // [cite: 105]
  const updated = await prisma.tag.update({ // [cite: 106]
    where: { id: Number(id) }, // [cite: 107]
    data: body, // [cite: 108]
  });
  return NextResponse.json(updated); // [cite: 110]
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) { // [cite: 112, 113]
  const id = (await params).id; // [cite: 114]
  await prisma.tag.delete({ // [cite: 115]
    where: { id: Number(id) }, // [cite: 116]
  });
  return NextResponse.json({ message: "Deleted successfully" }); // [cite: 119]
}