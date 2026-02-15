export type RentalRecord = {
  id: string; // Unique ID for each record
  hNo: string;
  ownerName: string;
  tenantName: string;
  rentPerMonth: number;
  dueDate: string; // YYYY-MM-DD
  dateStarted: string; // YYYY-MM-DD
  advancePayment: number;
  receiptAmount: number;
  datePaid: string; // YYYY-MM-DD
  due: number; // Calculated: rentPerMonth - receiptAmount
  status: 'Paid' | 'Partial' | 'Overdue';
  remarks: string;
};
