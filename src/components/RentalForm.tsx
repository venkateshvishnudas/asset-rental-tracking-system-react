import React, { useState, useEffect } from 'react';
import { RentalRecord } from '../types/rental';

interface RentalFormProps {
  record: RentalRecord | null;
  onSave: (recordData: Omit<RentalRecord, 'id' | 'due' | 'status'>) => void;
  onClose: () => void;
}

const RentalForm: React.FC<RentalFormProps> = ({ record, onSave, onClose }) => {
  const [formData, setFormData] = useState<Omit<RentalRecord, 'id' | 'due' | 'status'>>({
    hNo: '',
    ownerName: '',
    tenantName: '',
    rentPerMonth: 0,
    dueDate: '',
    dateStarted: '',
    advancePayment: 0,
    receiptAmount: 0,
    datePaid: '',
    remarks: '',
  });

  useEffect(() => {
    if (record) {
      setFormData({
        hNo: record.hNo,
        ownerName: record.ownerName,
        tenantName: record.tenantName,
        rentPerMonth: record.rentPerMonth,
        dueDate: record.dueDate,
        dateStarted: record.dateStarted,
        advancePayment: record.advancePayment,
        receiptAmount: record.receiptAmount,
        datePaid: record.datePaid,
        remarks: record.remarks,
      });
    } else {
      setFormData({ // Reset form for new entry
        hNo: '', ownerName: '', tenantName: '', rentPerMonth: 0, dueDate: '',
        dateStarted: '', advancePayment: 0, receiptAmount: 0, datePaid: '', remarks: '',
      });
    }
  }, [record]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: (name === 'rentPerMonth' || name === 'advancePayment' || name === 'receiptAmount') ? Number(value) : value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Basic validation example
    if (!formData.hNo || !formData.ownerName || !formData.tenantName || !formData.rentPerMonth || !formData.dueDate) {
      alert('Please fill in all required fields (H.no, Owner Name, Tenant Name, Rent PM, Due Date).');
      return;
    }
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative">
        <h2 className="text-2xl font-bold mb-6">{record ? 'Edit Rental Record' : 'Add New Rental Record'}</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">H.no:</label>
            <input type="text" name="hNo" value={formData.hNo} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Owner Name:</label>
            <input type="text" name="ownerName" value={formData.ownerName} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Tenant Name:</label>
            <input type="text" name="tenantName" value={formData.tenantName} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Rent Per Month:</label>
            <input type="number" name="rentPerMonth" value={formData.rentPerMonth} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Due Date:</label>
            <input type="date" name="dueDate" value={formData.dueDate} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Date Started:</label>
            <input type="date" name="dateStarted" value={formData.dateStarted} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Advance Payment:</label>
            <input type="number" name="advancePayment" value={formData.advancePayment} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Receipt Amount:</label>
            <input type="number" name="receiptAmount" value={formData.receiptAmount} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Date Paid:</label>
            <input type="date" name="datePaid" value={formData.datePaid} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
          </div>
          <div className="col-span-1 md:col-span-2">
            <label className="block text-gray-700 text-sm font-bold mb-2">Remarks:</label>
            <textarea name="remarks" value={formData.remarks} onChange={handleChange} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline resize-y h-24"></textarea>
          </div>
          <div className="col-span-1 md:col-span-2 flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
            >
              Save Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RentalForm;
