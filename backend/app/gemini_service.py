"""Gemini API integration for image analysis and blog content generation."""

import base64
from typing import List

import google.generativeai as genai
from .config import settings


def configure_gemini():
    genai.configure(api_key=settings.GEMINI_API_KEY)


async def generate_blog_draft(images_bytes: List[bytes], store_name: str) -> str:
    """
    Analyze food images and generate a Naver-blog-optimized markdown draft.

    Args:
        images_bytes: List of image file bytes (max 5)
        store_name: Restaurant name or Naver Map link

    Returns:
        Markdown string of the blog post draft
    """
    configure_gemini()
    model = genai.GenerativeModel("gemini-2.0-flash")

    # Build image parts for multimodal input
    image_parts = []
    for i, img_bytes in enumerate(images_bytes):
        image_parts.append({
            "mime_type": "image/jpeg",
            "data": base64.b64encode(img_bytes).decode("utf-8"),
        })

    prompt = f"""당신은 네이버 블로그 맛집 포스팅 전문 작가입니다.

아래 조건에 맞춰 맛집 블로그 포스팅 초안을 작성해주세요:

**맛집 정보**: {store_name}

**작성 규칙**:
1. 이모지를 풍부하게 사용하고, 친근하고 밝은 말투로 작성 (반말 톤)
2. 구조: 서론(방문 계기) → 본론(메뉴 소개 및 맛 평가) → 결론(총평 및 추천)
3. 사진 배치 가이드를 본문 중간에 반드시 삽입:
   - [사진 1 위치], [사진 2 위치] ... 형태로 표시
   - [네이버 지도 위치] 도 적절한 위치에 삽입
4. 네이버 블로그 SEO를 고려하여 자연스럽게 키워드 배치
5. 전체 분량: 800~1200자
6. 마크다운 형식으로 출력

**첨부 사진 분석 결과를 기반으로** 음식의 종류, 비주얼, 분위기를 파악하여 생동감 있게 묘사해주세요.
"""

    # Build content with images + text prompt
    content_parts = image_parts + [prompt]

    response = model.generate_content(content_parts)
    return response.text
