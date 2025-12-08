backend/fastapi-app/README.md
# FastAPI Backend

## Setup with uv (Recommended)

[uv](https://github.com/astral-sh/uv) is an extremely fast Python package installer and resolver.

1. Install uv:
```bash
# macOS/Linux
curl -LsSf https://astral.sh/uv/install.sh | sh

# Windows
powershell -c "irm https://astral.sh/uv/install.ps1 | iex"

# Or with pip
pip install uv
```

2. Initialize project (creates pyproject.toml):
```bash
uv init --python 3.12
```

3. Add dependencies:
```bash
uv add fastapi uvicorn[standard] pydantic python-dotenv ruff mypy pytest
```

4. Create .env file:
```bash
cp .env.example .env
```

5. Run the server:
```bash
uv run uvicorn app:app --reload --port 8000
```