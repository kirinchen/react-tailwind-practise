import Layout from './components/Layout';
import CounterCard from './components/CounterCard';

function App() {
  return (
    <Layout>
      <div className="space-y-8">
        {/* 標題區 */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            React + TypeScript + Tailwind
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            使用 Vite 建置的現代化前端開發環境。
          </p>
        </div>

        {/* Grid 排版應用：手機單欄，平板以上雙欄 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* 元件 1 */}
          <CounterCard />

          {/* 元件 2：靜態展示 */}
          <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-100 flex flex-col justify-center items-center text-center">
            <h3 className="text-lg font-bold text-indigo-800 mb-2">Type Safe!</h3>
            <p className="text-indigo-700 mb-4">
              使用 TypeScript 可以避免大多數常見的 Props 傳遞錯誤。
            </p>
            <div className="flex gap-2">
               <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
                 TypeScript
               </span>
               <span className="px-3 py-1 bg-cyan-100 text-cyan-700 text-xs font-bold rounded-full">
                 Tailwind v4
               </span>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}

export default App;