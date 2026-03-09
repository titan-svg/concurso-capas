// Mock data store for the contest platform

export interface Designer {
  id: string;
  name: string;
  email: string;
  password: string;
  portfolio: string;
  avatar: string;
  createdAt: string;
}

export interface Submission {
  id: string;
  designerId: string;
  designerName: string;
  designerAvatar: string;
  title: string;
  description: string;
  imageUrl: string;
  status: 'pending' | 'reviewed' | 'finalist' | 'winner' | 'rejected';
  rating: number;
  feedback: string;
  votes: number;
  createdAt: string;
}

export interface Contest {
  id: string;
  title: string;
  bookTitle: string;
  bookAuthor: string;
  bookGenre: string;
  bookSynopsis: string;
  coverRequirements: string[];
  prize: number;
  deadline: string;
  status: 'active' | 'voting' | 'closed';
  rules: string[];
}

// Initial mock data
export const designers: Designer[] = [
  {
    id: 'D001',
    name: 'Maria Santos',
    email: 'maria@email.com',
    password: '123456',
    portfolio: 'https://behance.net/mariasantos',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    createdAt: '2026-02-15T10:00:00Z',
  },
  {
    id: 'D002',
    name: 'João Silva',
    email: 'joao@email.com',
    password: '123456',
    portfolio: 'https://dribbble.com/joaosilva',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    createdAt: '2026-02-16T14:30:00Z',
  },
  {
    id: 'D003',
    name: 'Ana Oliveira',
    email: 'ana@email.com',
    password: '123456',
    portfolio: 'https://behance.net/anaoliveira',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    createdAt: '2026-02-17T09:15:00Z',
  },
  {
    id: 'D004',
    name: 'Carlos Mendes',
    email: 'carlos@email.com',
    password: '123456',
    portfolio: 'https://artstation.com/carlosmendes',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    createdAt: '2026-02-18T16:45:00Z',
  },
];

export const adminUser = {
  id: 'ADMIN001',
  name: 'Admin',
  email: 'admin@capacontest.com',
  password: 'admin123',
  role: 'admin' as const,
};

export const currentContest: Contest = {
  id: 'C001',
  title: 'Concurso de Capa - Despertar das Sombras',
  bookTitle: 'Despertar das Sombras',
  bookAuthor: 'Helena Rodrigues',
  bookGenre: 'Fantasia Urbana',
  bookSynopsis: 'Em uma São Paulo onde o sobrenatural se esconde nas sombras dos arranha-céus, Maya descobre que pode ver criaturas que outros não conseguem. Quando uma antiga profecia a coloca no centro de uma guerra entre dimensões, ela precisa aceitar seu destino como a última Guardiã das Sombras. Uma jornada épica de autodescoberta, magia e escolhas impossíveis que determinará o futuro de dois mundos.',
  coverRequirements: [
    'Dimensões: 15,5 x 23 cm (capa completa com lombada)',
    'Resolução mínima: 300 DPI',
    'Formato: CMYK para impressão',
    'Incluir título e nome do autor',
    'Estilo visual: Fantasia urbana, atmosfera misteriosa',
    'Elementos sugeridos: cidade, sombras, elementos mágicos',
  ],
  prize: 5000,
  deadline: '2026-04-15T23:59:59Z',
  status: 'active',
  rules: [
    'Apenas designers maiores de 18 anos podem participar',
    'Cada participante pode enviar até 3 propostas',
    'O design deve ser 100% original e de autoria própria',
    'É proibido o uso de imagens com direitos autorais de terceiros',
    'O vencedor cede os direitos de uso da arte para a editora',
    'A decisão do júri é final e irrevogável',
    'O prêmio será pago em até 30 dias após o anúncio do vencedor',
    'A editora reserva-se o direito de solicitar ajustes finais',
  ],
};

export const submissions: Submission[] = [
  {
    id: 'S001',
    designerId: 'D001',
    designerName: 'Maria Santos',
    designerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    title: 'Sombras da Metrópole',
    description: 'Uma interpretação visual que combina a silhueta de São Paulo com elementos sobrenaturais emergindo das sombras dos prédios.',
    imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
    status: 'finalist',
    rating: 5,
    feedback: 'Excelente composição e uso das cores. Captura perfeitamente a essência do livro.',
    votes: 142,
    createdAt: '2026-03-01T10:30:00Z',
  },
  {
    id: 'S002',
    designerId: 'D002',
    designerName: 'João Silva',
    designerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    title: 'A Guardiã',
    description: 'Foco na protagonista Maya com a cidade ao fundo, cercada por criaturas das sombras em um momento de poder.',
    imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
    status: 'reviewed',
    rating: 4,
    feedback: 'Boa execução técnica. A protagonista poderia ter mais destaque.',
    votes: 98,
    createdAt: '2026-03-02T14:15:00Z',
  },
  {
    id: 'S003',
    designerId: 'D003',
    designerName: 'Ana Oliveira',
    designerAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    title: 'Entre Dois Mundos',
    description: 'Design minimalista com divisão visual entre o mundo normal e o sobrenatural, usando contraste de luz e sombra.',
    imageUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop',
    status: 'finalist',
    rating: 5,
    feedback: 'Conceito muito criativo e execução impecável. O minimalismo funciona perfeitamente.',
    votes: 156,
    createdAt: '2026-03-03T09:45:00Z',
  },
  {
    id: 'S004',
    designerId: 'D004',
    designerName: 'Carlos Mendes',
    designerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    title: 'Cidade das Sombras',
    description: 'Vista panorâmica de São Paulo com elementos mágicos integrados à arquitetura, criando uma atmosfera cinematográfica.',
    imageUrl: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400&h=600&fit=crop',
    status: 'reviewed',
    rating: 4,
    feedback: 'Atmosfera muito bem construída. Considerar mais ênfase no título.',
    votes: 87,
    createdAt: '2026-03-04T11:20:00Z',
  },
  {
    id: 'S005',
    designerId: 'D001',
    designerName: 'Maria Santos',
    designerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    title: 'O Despertar',
    description: 'Segunda proposta com foco em elementos de fantasia e tipografia expressiva.',
    imageUrl: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=600&fit=crop',
    status: 'pending',
    rating: 0,
    feedback: '',
    votes: 45,
    createdAt: '2026-03-05T16:00:00Z',
  },
  {
    id: 'S006',
    designerId: 'D002',
    designerName: 'João Silva',
    designerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    title: 'Noite Mágica',
    description: 'Cena noturna da cidade com portais dimensionais se abrindo no céu.',
    imageUrl: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=600&fit=crop',
    status: 'pending',
    rating: 0,
    feedback: '',
    votes: 32,
    createdAt: '2026-03-06T08:30:00Z',
  },
  {
    id: 'S007',
    designerId: 'D003',
    designerName: 'Ana Oliveira',
    designerAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    title: 'Profecia',
    description: 'Design com elementos de profecia antiga e símbolos místicos.',
    imageUrl: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=600&fit=crop',
    status: 'pending',
    rating: 0,
    feedback: '',
    votes: 28,
    createdAt: '2026-03-07T13:45:00Z',
  },
  {
    id: 'S008',
    designerId: 'D004',
    designerName: 'Carlos Mendes',
    designerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    title: 'Dualidade',
    description: 'Representação visual da dualidade entre luz e escuridão no universo do livro.',
    imageUrl: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=600&fit=crop',
    status: 'reviewed',
    rating: 3,
    feedback: 'Conceito interessante, mas a execução poderia ser mais refinada.',
    votes: 54,
    createdAt: '2026-03-08T10:00:00Z',
  },
];

// Helper functions
export function getDesignerByEmail(email: string): Designer | undefined {
  return designers.find(d => d.email === email);
}

export function getDesignerById(id: string): Designer | undefined {
  return designers.find(d => d.id === id);
}

export function getSubmissionsByDesigner(designerId: string): Submission[] {
  return submissions.filter(s => s.designerId === designerId);
}

export function addDesigner(designer: Designer): void {
  designers.push(designer);
}

export function addSubmission(submission: Submission): void {
  submissions.push(submission);
}

export function updateSubmission(id: string, updates: Partial<Submission>): Submission | null {
  const index = submissions.findIndex(s => s.id === id);
  if (index === -1) return null;
  submissions[index] = { ...submissions[index], ...updates };
  return submissions[index];
}
