import React from 'react';
import { ChevronRight, AlertCircle, Maximize2 } from 'lucide-react';

const TreeNode = ({ name, children }) => (
  <div className="ml-6 border-l-2 border-indigo-100 pl-4 my-3">
    <div className="flex items-center space-x-2">
      <ChevronRight size={16} className="text-indigo-400" />
      <span className="bg-indigo-50 px-4 py-1 rounded-lg font-bold text-indigo-700 border border-indigo-100 shadow-sm">
        {name}
      </span>
    </div>
    {children && Object.entries(children).map(([childName, subChildren]) => (
      <TreeNode key={childName} name={childName} children={subChildren} />
    ))}
  </div>
);

const TreeView = ({ data }) => (
  <div className={`p-5 rounded-xl border-2 ${data.has_cycle ? 'border-red-100 bg-red-50/30' : 'border-indigo-50 bg-white'}`}>
    <div className="flex justify-between items-center mb-4">
      <div className="flex items-center space-x-2">
        <span className="text-sm font-uppercase tracking-wider text-gray-500 font-bold">ROOT</span>
        <span className="text-xl font-black text-gray-900">{data.root}</span>
      </div>
      {data.has_cycle ? (
        <div className="flex items-center text-red-600 bg-red-100 px-3 py-1 rounded-full text-xs font-bold">
          <AlertCircle size={14} className="mr-1" /> CYCLE
        </div>
      ) : (
        <div className="flex items-center text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full text-xs font-bold">
          <Maximize2 size={14} className="mr-1" /> DEPTH {data.depth}
        </div>
      )}
    </div>
    
    {!data.has_cycle ? (
      Object.entries(data.tree).map(([rootName, children]) => (
        <TreeNode key={rootName} name={rootName} children={children} />
      ))
    ) : (
      <p className="text-red-400 italic text-sm">Tree view unavailable due to circular references.</p>
    )}
  </div>
);

export default TreeView;