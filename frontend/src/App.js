import React, { useState } from 'react';
import InputForm from './components/InputForm';
import TreeView from './components/TreeView';
import SummaryCards from './components/SummaryCards';

function App() {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (inputData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/bfhl`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: inputData })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'API failed');
      setResponse(data); // Display API response [cite: 121]
    } catch (err) {
      setError(err.message); // Show clear error message [cite: 123]
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-4xl font-extrabold text-indigo-900 mb-8 text-center">
        Hierarchy Graph Analyzer
      </h1>
      
      <InputForm onSubmit={handleSubmit} isLoading={loading} />

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 my-6">
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {response && (
        <div className="mt-10 space-y-8">
          <SummaryCards summary={response.summary} />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-red-600 mb-2">Invalid Entries</h3>
              <div className="flex flex-wrap gap-2">
                {response.invalid_entries.length > 0 ? 
                  response.invalid_entries.map((e, i) => <span key={i} className="bg-red-50 text-red-700 px-2 py-1 rounded text-sm">{e}</span>) 
                  : <span className="text-gray-400">None</span>}
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-orange-600 mb-2">Duplicate Edges</h3>
              <div className="flex flex-wrap gap-2">
                {response.duplicate_edges.length > 0 ? 
                  response.duplicate_edges.map((e, i) => <span key={i} className="bg-orange-50 text-orange-700 px-2 py-1 rounded text-sm">{e}</span>) 
                  : <span className="text-gray-400">None</span>}
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Forest View</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {response.hierarchies.map((h, i) => (
                <TreeView key={i} data={h} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;