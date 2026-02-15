import React, { useState, useEffect } from 'react';
import { RentalRecord } from './types/rental';
import { getRecords, saveRecords } from './utils/localStorage';
import { v4 as uuidv4 } from 'uuid';
import RentalTable from './components/RentalTable';
import RentalForm from './components/RentalForm';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  const [records, setRecords] = useState<RentalRecord[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<RentalRecord | null>(null);

  useEffect(() => {
    setRecords(getRecords());
  }, []);

  useEffect(() => {
    saveRecords(records);
  }, [records]);

  const calculateRecordFields = (record: Omit<RentalRecord, 'id' | 'due' | 'status'>, existingId?: string): RentalRecord => {
    const rentPerMonth = Number(record.rentPerMonth || 0);
    const receiptAmount = Number(record.receiptAmount || 0);
    const due = rentPerMonth - receiptAmount;

    let status: RentalRecord['status'];
    if (due <= 0) {
      status = 'Paid';
    } else if (receiptAmount > 0 && due > 0) {
      status = 'Partial';
    } else {
      status = 'Overdue'; // Assuming overdue if nothing paid and due is positive
    }

    return {
      ...record,
      id: existingId || uuidv4(),
      rentPerMonth,
      receiptAmount,
      advancePayment: Number(record.advancePayment || 0),
      due,
      status,
    };
  };

  const handleSaveRecord = (recordData: Omit<RentalRecord, 'id' | 'due' | 'status'>) => {
    if (currentRecord) {
      // Edit existing record
      setRecords(records.map(r =>
        r.id === currentRecord.id
          ? calculateRecordFields(recordData, currentRecord.id)
          : r
      ));
    } else {
      // Create new record
      setRecords([...records, calculateRecordFields(recordData)]);
    }
    setIsModalOpen(false);
    setCurrentRecord(null);
  };

  const handleEditRecord = (record: RentalRecord) => {
    setCurrentRecord(record);
    setIsModalOpen(true);
  };

  const handleDeleteRecord = (id: string) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      setRecords(records.filter(record => record.id !== id));
    }
  };

  const handleAddRecord = () => {
    setCurrentRecord(null);
    setIsModalOpen(true);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-6">Asset Rental Tracking System</h1>
      <Dashboard records={records} />
      <div className="flex justify-end mb-4">
        <button
          onClick={handleAddRecord}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Add New Rental
        </button>
      </div>
      <RentalTable
        records={records}
        onEdit={handleEditRecord}
        onDelete={handleDeleteRecord}
      />
      {isModalOpen && (
        <RentalForm
          record={currentRecord}
          onSave={handleSaveRecord}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
