import React from 'react';
import { RentalRecord } from '../types/rental';

interface DashboardProps {
  records: RentalRecord[];
}

const Dashboard: React.FC<DashboardProps> = ({ records }) => {
  const totalProperties = records.length;
  const totalMonthlyRent = records.reduce((sum, record) => sum + record.rentPerMonth, 0);
  const totalOutstandingDue = records.reduce((sum, record) => sum + record.due, 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white p-4 rounded shadow-md text-center">
        <h3 className="text-lg font-semibold text-gray-700">Total Properties</h3>
        <p className="text-3xl font-bold text-blue-600">{totalProperties}</p>
      </div>
      <div className="bg-white p-4 rounded shadow-md text-center">
        <h3 className="text-lg font-semibold text-gray-700">Total Monthly Rent</h3>
        <p className="text-3xl font-bold text-green-600">₹{totalMonthlyRent.toLocaleString()}</p>
      </div>
      <div className="bg-white p-4 rounded shadow-md text-center">
        <h3 className="text-lg font-semibold text-gray-700">Total Outstanding Due</h3>
        <p className="text-3xl font-bold text-red-600">₹{totalOutstandingDue.toLocaleString()}</p>
      </div>
    </div>
  );
};

export default Dashboard;
