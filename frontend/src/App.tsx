import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import PostViewPage from "./pages/PostViewPage";

function App() {
  return (
    <div className="min-h-screen">
      <header className="p-6 text-center">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          🍽️ LazyBlogger
        </h1>
        <p className="text-gray-400 mt-1 text-sm">
          사진과 상호명만 주면 AI가 블로그 초안을 뚝딱
        </p>
      </header>
      <main className="max-w-3xl mx-auto px-4 pb-12">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/posts/:id" element={<PostViewPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
