import React from 'react';

const SummaryCards = ({ summary }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    <div className="bg-indigo-600 p-6 rounded-2xl text-white shadow-md">
      <p className="text-indigo-100 text-xs font-bold uppercase tracking-wider">Total Trees [cite: 63]</p>
      <p className="text-4xl font-black mt-1">{summary.total_trees}</p>
    </div>
    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
      <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Total Cycles</p>
      <p className="text-4xl font-black text-red-500 mt-1">{summary.total_cycles}</p>
    </div>
    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
      <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Largest Tree Root [cite: 62]</p>
      <p className="text-4xl font-black text-indigo-900 mt-1">{summary.largest_tree_root || 'N/A'}</p>
    </div>
  </div>
);

export default SummaryCards;