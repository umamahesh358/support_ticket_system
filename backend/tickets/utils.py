import json
import logging

from django.conf import settings

logger = logging.getLogger(__name__)

# ── Valid choices ──────────────────────────────────────────────────
VALID_CATEGORIES = {"billing", "technical", "account", "general"}
VALID_PRIORITIES = {"low", "medium", "high", "critical"}

DEFAULT_CATEGORY = "general"
DEFAULT_PRIORITY = "low"

SYSTEM_PROMPT = (
    "You are a support-ticket classifier. Given a ticket description, "
    "respond ONLY with a JSON object containing two keys:\n"
    '  "suggested_category": one of "billing", "technical", "account", "general"\n'
    '  "suggested_priority": one of "low", "medium", "high", "critical"\n'
    "Do not include any other text."
)


def classify_ticket(description: str) -> dict:
    """
    Send a ticket description to the OpenAI API and return a dict with
    `suggested_category` and `suggested_priority`.

    Falls back to {"suggested_category": "general", "suggested_priority": "low"}
    if the API call fails or returns an unparseable response.
    """
    defaults = {
        "suggested_category": DEFAULT_CATEGORY,
        "suggested_priority": DEFAULT_PRIORITY,
    }

    api_key = settings.OPENAI_API_KEY
    if not api_key:
        logger.warning("OPENAI_API_KEY is not configured — returning defaults.")
        return defaults

    try:
        from openai import OpenAI

        client = OpenAI(api_key=api_key)

        completion = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": description},
            ],
            temperature=0,
            max_tokens=60,
        )

        raw = completion.choices[0].message.content.strip()
        result = json.loads(raw)

        # Validate and sanitise
        suggested_category = result.get("suggested_category", DEFAULT_CATEGORY)
        suggested_priority = result.get("suggested_priority", DEFAULT_PRIORITY)

        return {
            "suggested_category": suggested_category if suggested_category in VALID_CATEGORIES else DEFAULT_CATEGORY,
            "suggested_priority": suggested_priority if suggested_priority in VALID_PRIORITIES else DEFAULT_PRIORITY,
        }

    except json.JSONDecodeError:
        logger.error("Failed to parse AI response as JSON.")
        return defaults
    except Exception as exc:
        logger.error("OpenAI API error: %s", exc)
        return defaults
