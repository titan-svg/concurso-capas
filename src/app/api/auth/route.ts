import { NextRequest, NextResponse } from 'next/server';
import { designers, adminUser, addDesigner, getDesignerByEmail } from '@/lib/data';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, email, password, name, portfolio } = body;

    if (action === 'login') {
      // Check admin
      if (email === adminUser.email && password === adminUser.password) {
        return NextResponse.json({
          success: true,
          user: {
            id: adminUser.id,
            name: adminUser.name,
            email: adminUser.email,
            role: 'admin',
          },
        });
      }

      // Check designers
      const designer = getDesignerByEmail(email);
      if (designer && designer.password === password) {
        return NextResponse.json({
          success: true,
          user: {
            id: designer.id,
            name: designer.name,
            email: designer.email,
            role: 'designer',
            avatar: designer.avatar,
            portfolio: designer.portfolio,
          },
        });
      }

      return NextResponse.json(
        { error: 'Email ou senha inválidos' },
        { status: 401 }
      );
    }

    if (action === 'register') {
      if (!name || !email || !password) {
        return NextResponse.json(
          { error: 'Todos os campos obrigatórios devem ser preenchidos' },
          { status: 400 }
        );
      }

      // Check if email already exists
      if (getDesignerByEmail(email) || email === adminUser.email) {
        return NextResponse.json(
          { error: 'Este email já está cadastrado' },
          { status: 400 }
        );
      }

      const newDesigner = {
        id: `D${Date.now()}`,
        name,
        email,
        password,
        portfolio: portfolio || '',
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=4f46e5&color=fff`,
        createdAt: new Date().toISOString(),
      };

      addDesigner(newDesigner);

      return NextResponse.json({
        success: true,
        user: {
          id: newDesigner.id,
          name: newDesigner.name,
          email: newDesigner.email,
          role: 'designer',
          avatar: newDesigner.avatar,
          portfolio: newDesigner.portfolio,
        },
      });
    }

    return NextResponse.json(
      { error: 'Ação inválida' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
