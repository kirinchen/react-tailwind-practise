import React, { useState } from 'react';

const CounterCard = () => {
  // 明確指定 state 為 number 型別
  const [count, setCount] = useState<number>(0);

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-shadow duration-300">
      <div className="p-6">
        <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
          互動測試 (TS)
        </div>
        <p className="block mt-1 text-lg leading-tight font-medium text-black">
          TypeScript 計數器
        </p>
        <p className="mt-2 text-gray-500">
          點擊次數：
          <span className="font-bold text-indigo-600 text-2xl ml-2">{count}</span>
        </p>
        
        <div className="mt-6 flex space-x-3">
          <button 
            onClick={() => setCount(count + 1)}
            className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 active:bg-indigo-800 transition-colors"
          >
            增加 (+1)
          </button>
          
          <button 
            onClick={() => setCount(0)}
            className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-200 transition-colors"
          >
            重置
          </button>
        </div>
      </div>
    </div>
  );
};

export default CounterCard;