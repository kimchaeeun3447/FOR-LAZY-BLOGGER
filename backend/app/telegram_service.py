"""Telegram Bot API integration for notification delivery."""

import httpx
from .config import settings


async def send_telegram_notification(post_id: int, post_count: int) -> bool:
    """
    Send a reminder notification via Telegram Bot API.

    Args:
        post_id: The generated post ID
        post_count: Total post count this month for motivation

    Returns:
        True if message sent successfully
    """
    bot_token = settings.TELEGRAM_BOT_TOKEN
    chat_id = settings.TELEGRAM_CHAT_ID
    frontend_url = settings.FRONTEND_URL

    if not bot_token or not chat_id:
        print("[WARN] Telegram credentials not configured. Skipping notification.")
        return False

    message = (
        f"🚨 이번 달 {post_count}번째 맛집 포스팅 초안 배달 완료!\n\n"
        f"게으름 피우지 말고 5분만 투자해서 복사해 올리삼요! 💪\n\n"
        f"👉 링크: {frontend_url}/posts/{post_id}"
    )

    url = f"https://api.telegram.org/bot{bot_token}/sendMessage"
    payload = {
        "chat_id": chat_id,
        "text": message,
        "parse_mode": "HTML",
    }

    async with httpx.AsyncClient() as client:
        response = await client.post(url, json=payload)
        if response.status_code == 200:
            return True
        else:
            print(f"[ERROR] Telegram API error: {response.status_code} - {response.text}")
            return False
