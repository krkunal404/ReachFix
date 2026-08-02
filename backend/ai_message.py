import os

from groq import Groq

GROQ_MODEL = os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile")

SYSTEM_PROMPT = (
    "You write short WhatsApp broadcast messages for event organizers reaching out "
    "to their contacts. Rules:\n"
    "- Use the personalization variables {{name}}, {{event}}, and {{city}} where natural.\n"
    "- Keep it under 400 characters, no markdown, no emoji overuse (at most one).\n"
    "- Match the requested tone exactly.\n"
    "- Sign off briefly (e.g. '- ReachFix Team').\n"
    "- Output ONLY the message text, nothing else. Do not wrap it in quotes."
)


class AIMessageError(RuntimeError):
    pass


def generate_message(context: str, tone: str) -> str:
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        raise AIMessageError(
            "GROQ_API_KEY is not set. Add it to backend/.env to enable AI message generation."
        )

    client = Groq(api_key=api_key)

    try:
        completion = client.chat.completions.create(
            model=GROQ_MODEL,
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {
                    "role": "user",
                    "content": f"Tone: {tone}\n\nWhat I want to communicate:\n{context}",
                },
            ],
            temperature=0.6,
            max_tokens=300,
        )
    except Exception as exc:  # groq SDK raises its own APIError subclasses
        raise AIMessageError(f"Groq request failed: {exc}") from exc

    message = completion.choices[0].message.content
    if not message:
        raise AIMessageError("Groq returned an empty message.")

    message = message.strip()
    if len(message) >= 2 and message[0] == message[-1] and message[0] in "\"'":
        message = message[1:-1].strip()
    return message
