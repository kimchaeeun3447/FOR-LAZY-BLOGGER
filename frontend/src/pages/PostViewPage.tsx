import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { fetchPost } from "../api";

interface Post {
  id: number;
  store_name: string;
  created_at: string;
  content_markdown: string;
  status: string;
}

function PostViewPage() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchPost(Number(id))
      .then(setPost)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleCopy = async () => {
    if (!post) return;
    try {
      await navigator.clipboard.writeText(post.content_markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const textarea = document.createElement("textarea");
      textarea.value = post.content_markdown;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-pulse text-purple-400 text-lg">
          로딩 중...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-400 py-12">
        <p className="text-2xl mb-2">😢</p>
        <p>{error}</p>
      </div>
    );
  }

  if (!post) return null;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">{post.store_name}</h2>
          <p className="text-gray-400 text-sm">
            {new Date(post.created_at).toLocaleString("ko-KR")}
          </p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            post.status === "COMPLETED"
              ? "bg-green-900/50 text-green-300"
              : post.status === "NOTIFIED"
                ? "bg-yellow-900/50 text-yellow-300"
                : "bg-gray-700 text-gray-300"
          }`}
        >
          {post.status}
        </span>
      </div>

      {/* Glass Card Content */}
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
        <div className="prose prose-invert prose-purple max-w-none">
          <ReactMarkdown>{post.content_markdown}</ReactMarkdown>
        </div>
      </div>

      {/* Copy Button */}
      <button
        onClick={handleCopy}
        className={`w-full py-3 rounded-xl font-semibold transition-all ${
          copied
            ? "bg-green-600 text-white"
            : "bg-white/10 border border-white/20 text-white hover:bg-white/20"
        }`}
      >
        {copied ? "✅ 복사 완료!" : "📋 본문 전체 복사"}
      </button>
    </div>
  );
}

export default PostViewPage;
