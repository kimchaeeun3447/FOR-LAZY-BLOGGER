import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { generatePost } from "../api";
import { useAppStore } from "../store";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const [files, setFiles] = useState<File[]>([]);
  const [storeName, setStoreName] = useState("");
  const { isLoading, error, setLoading, setError } = useAppStore();
  const navigate = useNavigate();

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const total = [...files, ...acceptedFiles].slice(0, 5);
      setFiles(total);
    },
    [files]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".jpeg", ".jpg", ".png", ".webp"] },
    maxFiles: 5,
  });

  const handleSubmit = async () => {
    if (files.length === 0) {
      setError("최소 1장의 사진을 업로드해주세요.");
      return;
    }
    if (!storeName.trim()) {
      setError("상호명을 입력해주세요.");
      return;
    }

    setError(null);
    setLoading(true);
    try {
      const result = await generatePost(files, storeName.trim());
      navigate(`/posts/${result.id}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "알 수 없는 오류 발생");
    } finally {
      setLoading(false);
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">
      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all
          ${isDragActive ? "border-purple-400 bg-purple-900/20" : "border-gray-600 hover:border-purple-500 bg-white/5"}
          backdrop-blur-md`}
      >
        <input {...getInputProps()} />
        <div className="text-4xl mb-2">📸</div>
        {isDragActive ? (
          <p className="text-purple-300">여기에 놓으세요!</p>
        ) : (
          <p className="text-gray-300">
            맛집 사진을 드래그하거나 클릭하여 업로드 (최대 5장)
          </p>
        )}
      </div>

      {/* Image Previews */}
      {files.length > 0 && (
        <div className="flex gap-3 flex-wrap">
          {files.map((file, i) => (
            <div key={i} className="relative group">
              <img
                src={URL.createObjectURL(file)}
                alt={`미리보기 ${i + 1}`}
                className="w-20 h-20 object-cover rounded-lg border border-gray-600"
              />
              <button
                onClick={() => removeFile(i)}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                aria-label={`사진 ${i + 1} 삭제`}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Store Name Input */}
      <input
        type="text"
        placeholder="맛집 상호명 또는 네이버 지도 링크 입력"
        value={storeName}
        onChange={(e) => setStoreName(e.target.value)}
        className="w-full px-4 py-3 rounded-xl bg-white/10 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 backdrop-blur-md"
      />

      {/* Error Message */}
      {error && (
        <p className="text-red-400 text-sm" role="alert">
          ⚠️ {error}
        </p>
      )}

      {/* Submit Button */}
      <button
        onClick={handleSubmit}
        disabled={isLoading}
        className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-purple-900/30"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="animate-spin h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            AI가 열심히 쓰는 중...
          </span>
        ) : (
          "🚀 초안 생성하기"
        )}
      </button>
    </div>
  );
}

export default HomePage;
