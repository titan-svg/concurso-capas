import { NextRequest, NextResponse } from 'next/server';
import { submissions, addSubmission, updateSubmission, getSubmissionsByDesigner, getDesignerById } from '@/lib/data';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const designerId = searchParams.get('designerId');
  const status = searchParams.get('status');

  let result = [...submissions];

  if (designerId) {
    result = getSubmissionsByDesigner(designerId);
  }

  if (status) {
    result = result.filter(s => s.status === status);
  }

  // Sort by votes (descending) and then by date
  result.sort((a, b) => {
    if (b.votes !== a.votes) return b.votes - a.votes;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return NextResponse.json({
    submissions: result,
    total: result.length,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { designerId, title, description, imageUrl } = body;

    if (!designerId || !title || !description || !imageUrl) {
      return NextResponse.json(
        { error: 'Todos os campos são obrigatórios' },
        { status: 400 }
      );
    }

    const designer = getDesignerById(designerId);
    if (!designer) {
      return NextResponse.json(
        { error: 'Designer não encontrado' },
        { status: 404 }
      );
    }

    // Check submission limit (3 per designer)
    const existingSubmissions = getSubmissionsByDesigner(designerId);
    if (existingSubmissions.length >= 3) {
      return NextResponse.json(
        { error: 'Limite de 3 submissões por participante atingido' },
        { status: 400 }
      );
    }

    const newSubmission = {
      id: `S${Date.now()}`,
      designerId,
      designerName: designer.name,
      designerAvatar: designer.avatar,
      title,
      description,
      imageUrl,
      status: 'pending' as const,
      rating: 0,
      feedback: '',
      votes: 0,
      createdAt: new Date().toISOString(),
    };

    addSubmission(newSubmission);

    return NextResponse.json({
      success: true,
      submission: newSubmission,
    });
  } catch (error) {
    console.error('Submission error:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status, rating, feedback, votes } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'ID da submissão é obrigatório' },
        { status: 400 }
      );
    }

    const updates: Partial<typeof submissions[0]> = {};
    if (status) updates.status = status;
    if (rating !== undefined) updates.rating = rating;
    if (feedback !== undefined) updates.feedback = feedback;
    if (votes !== undefined) updates.votes = votes;

    const updated = updateSubmission(id, updates);

    if (!updated) {
      return NextResponse.json(
        { error: 'Submissão não encontrada' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      submission: updated,
    });
  } catch (error) {
    console.error('Update error:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
