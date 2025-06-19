import { Task } from '@/types/task';

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Momsdeklaration för maj 2025',
    description: 'Deklarationen ska vara inskickad senaste den 14 juli 2025.',
    dueDate: new Date(2025, 6, 14), // 14 juli 2025 (month is 0-indexed)
    category: 'Skatter',
    isCompleted: false,
    priority: 'high',
    amount: 8753,
    penaltyWarning: 'Om detta inte betalas in tid riskerar du böter på 1250 kr',
    companyId: '1'
  },
  {
    id: '2',
    title: 'Arbetsgivardeklaration för juni 2025',
    description: 'Deklarationen ska vara inskickad senast 14 juli 2025.',
    dueDate: new Date(2025, 6, 14), // 14 juli 2025 (month is 0-indexed)
    category: 'Lön',
    isCompleted: false,
    priority: 'high',
    amount: 6420,
    companyId: '1'
  },
  {
    id: '3',
    title: 'Periodisk sammanställning för maj 2025',
    description: 'Periodiska sammanställningen ska vara inskickad senaste 20 juni 2025',
    dueDate: new Date(2025, 5, 20), // 20 juni 2025 (month is 0-indexed)
    category: 'Tillstånd',
    isCompleted: false,
    priority: 'medium',
    penaltyWarning: 'Om detta inte betalas in tid riskerar du böter på 1250 kr',
    companyId: '2'
  },
  {
    id: '4',
    title: 'Kvartalsrapport',
    description: 'Förbered Q2 finansiella rapporter.',
    dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days
    category: 'Rapportering',
    isCompleted: false,
    priority: 'low',
    companyId: '3'
  },
  {
    id: '5',
    title: 'Förnya försäkring',
    description: 'Förnya företagets ansvarsförsäkring.',
    dueDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000), // 25 days
    category: 'Försäkring',
    isCompleted: false,
    priority: 'high',
    amount: 4500,
    companyId: '4'
  },
  {
    id: '6',
    title: 'Skicka årsredovisning',
    description: 'Annual financial report submission.',
    dueDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000), // 20 days
    category: 'Rapportering',
    isCompleted: false,
    priority: 'medium',
    companyId: '5'
  }
];
