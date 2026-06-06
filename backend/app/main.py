"""FastAPI application entry point."""

from contextlib import asynccontextmanager
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List

from .database import init_db, get_db
from .gemini_service import generate_blog_draft
from .telegram_service import send_telegram_notification


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize database on startup."""
    await init_db()
    yield


app = FastAPI(title="LazyBlogger API", version="1.0.0", lifespan=lifespan)

# CORS for local frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/api/posts/generate")
async def generate_post(
    images: List[UploadFile] = File(description="맛집 사진 (최대 5장)"),
    store_name: str = Form(description="맛집 상호명 또는 네이버 지도 링크"),
):
    """Generate a blog post draft from images and store info."""
    # Validate input
    if not images:
        raise HTTPException(status_code=400, detail="최소 1장의 이미지를 업로드해주세요.")
    if len(images) > 5:
        raise HTTPException(status_code=400, detail="이미지는 최대 5장까지 업로드 가능합니다.")
    if not store_name.strip():
        raise HTTPException(status_code=400, detail="상호명을 입력해주세요.")

    # Read image bytes
    images_bytes = []
    for img in images:
        content = await img.read()
        images_bytes.append(content)

    # Generate blog draft via Gemini
    try:
        markdown_content = await generate_blog_draft(images_bytes, store_name.strip())
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI 콘텐츠 생성 실패: {str(e)}")

    # Save to database
    db = await get_db()
    try:
        cursor = await db.execute(
            "INSERT INTO posts (store_name, content_markdown, status) VALUES (?, ?, ?)",
            (store_name.strip(), markdown_content, "PENDING"),
        )
        await db.commit()
        post_id = cursor.lastrowid

        # Get monthly post count
        count_cursor = await db.execute(
            "SELECT COUNT(*) FROM posts WHERE strftime('%Y-%m', created_at) = strftime('%Y-%m', 'now')"
        )
        row = await count_cursor.fetchone()
        post_count = row[0] if row else 1

        # Send telegram notification
        notified = await send_telegram_notification(post_id, post_count)
        if notified:
            await db.execute(
                "UPDATE posts SET status = ? WHERE id = ?", ("NOTIFIED", post_id)
            )
            await db.commit()

    finally:
        await db.close()

    return {"id": post_id, "status": "SUCCESS", "message": "초안 생성 및 알림 완료"}


@app.get("/api/posts/{post_id}")
async def get_post(post_id: int):
    """Retrieve a specific blog post draft."""
    db = await get_db()
    try:
        cursor = await db.execute("SELECT * FROM posts WHERE id = ?", (post_id,))
        row = await cursor.fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="포스팅을 찾을 수 없습니다.")
        return {
            "id": row[0],
            "store_name": row[1],
            "created_at": row[2],
            "content_markdown": row[3],
            "status": row[4],
        }
    finally:
        await db.close()


@app.get("/api/posts")
async def list_posts():
    """List all blog post drafts."""
    db = await get_db()
    try:
        cursor = await db.execute("SELECT * FROM posts ORDER BY created_at DESC")
        rows = await cursor.fetchall()
        return [
            {
                "id": row[0],
                "store_name": row[1],
                "created_at": row[2],
                "content_markdown": row[3],
                "status": row[4],
            }
            for row in rows
        ]
    finally:
        await db.close()
