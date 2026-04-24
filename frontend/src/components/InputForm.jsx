import React, { useState } from 'react';

const InputForm = ({ onSubmit, isLoading }) => {
  const [text, setText] = useState('["A->B", "A->C", "B->D", "X->Y", "Y->X"]');

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const parsed = JSON.parse(text);
      onSubmit(parsed); // [cite: 120]
    } catch (err) {
      alert("Please enter valid JSON array like [\"A->B\", \"C->D\"]");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg border border-indigo-50">
      <label className="block text-sm font-medium text-gray-700 mb-2">Node List (JSON Array) [cite: 119]</label>
      <textarea
        className="w-full h-32 p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono text-sm"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder='["A->B", "B->C"]'
      />
      <button
        type="submit"
        disabled={isLoading}
        className="mt-4 w-full bg-indigo-600 text-white py-3 px-6 rounded-xl font-bold hover:bg-indigo-700 transition disabled:opacity-50"
      >
        {isLoading ? 'Processing...' : 'Analyze Graph'}
      </button>
    </form>
  );
};

export default InputForm;