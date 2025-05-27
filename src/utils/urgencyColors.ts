
import { differenceInDays, differenceInHours } from 'date-fns';

export const getUrgencyColor = (dueDate: Date): string => {
  const now = new Date();
  const daysUntilDue = differenceInDays(dueDate, now);
  const hoursUntilDue = differenceInHours(dueDate, now);
  
  if (hoursUntilDue < 0) {
    return 'text-red-600'; // Overdue
  } else if (hoursUntilDue <= 24) {
    return 'text-red-500'; // Final day
  } else if (daysUntilDue <= 7) {
    return 'text-amber-500'; // 1 week before
  } else if (daysUntilDue <= 30) {
    return 'text-blue-500'; // 1 month before
  } else {
    return 'text-green-500'; // More than 1 month
  }
};

export const getUrgencyBgColor = (dueDate: Date): string => {
  const now = new Date();
  const daysUntilDue = differenceInDays(dueDate, now);
  const hoursUntilDue = differenceInHours(dueDate, now);
  
  if (hoursUntilDue < 0) {
    return 'bg-red-50 border-red-200'; // Overdue
  } else if (hoursUntilDue <= 24) {
    return 'bg-red-50 border-red-200'; // Final day
  } else if (daysUntilDue <= 7) {
    return 'bg-amber-50 border-amber-200'; // 1 week before
  } else if (daysUntilDue <= 30) {
    return 'bg-blue-50 border-blue-200'; // 1 month before
  } else {
    return 'bg-green-50 border-green-200'; // More than 1 month
  }
};

export const getCountdownText = (dueDate: Date): string => {
  const now = new Date();
  const daysUntilDue = differenceInDays(dueDate, now);
  const hoursUntilDue = differenceInHours(dueDate, now);
  
  if (hoursUntilDue < 0) {
    const overdueDays = Math.abs(daysUntilDue);
    return overdueDays === 0 ? 'Försenad' : `${overdueDays} dagar försenad`;
  } else if (hoursUntilDue <= 24) {
    return `${hoursUntilDue} timmar kvar`;
  } else if (daysUntilDue <= 7) {
    return `${daysUntilDue} dagar kvar`;
  } else {
    return `${daysUntilDue} dagar kvar`;
  }
};
