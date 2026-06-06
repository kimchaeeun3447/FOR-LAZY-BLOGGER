const BASE_URL = "/api";

export async function generatePost(
  images: File[],
  storeName: string
): Promise<{ id: number; status: string; message: string }> {
  const formData = new FormData();
  images.forEach((img) => formData.append("images", img));
  formData.append("store_name", storeName);

  const response = await fetch(`${BASE_URL}/posts/generate`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.detail || "요청 실패");
  }

  return response.json();
}

export async function fetchPost(postId: number) {
  const response = await fetch(`${BASE_URL}/posts/${postId}`);
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.detail || "포스트를 불러올 수 없습니다.");
  }
  return response.json();
}

export async function fetchPosts() {
  const response = await fetch(`${BASE_URL}/posts`);
  if (!response.ok) throw new Error("목록을 불러올 수 없습니다.");
  return response.json();
}
