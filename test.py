import requests

API_KEY = "**********************"

response = requests.post(
    "https://openrouter.ai/api/v1/chat/completions",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json"
    },
    json={
        "model": "moonshotai/kimi-k2",
        "messages": [
            {
                "role": "user",
                "content": "smart rings "
            }
        ],
        "max_tokens": 100
    }
)

result = response.json()

print(result["choices"][0]["message"]["content"])