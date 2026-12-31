# ULTIHACKING — SaaS Hacking Platform
Real, deployable, not localhost-only. Uncensored local AI brain (Ollama) + live tools + academy + CTF + LLM/RAG/MCP attack lab.
## Run anywhere
```bash
ollama pull huihui_ai/qwen3-abliterated:8b
ollama pull huihui_ai/qwen2.5-coder-abliterate:7b
ollama serve
docker compose up -d
```
Or: `node server.js` then tunnel: `cloudflared tunnel --url http://localhost:8899`
## Features
- **AI Brain**: uncensored abliterated Qwen3 8B + coder 7B, free, no API key
- **Academy**: Level 0 (what is a network?) → Level 10, each with practical lab
- **Live Tools**: nmap / ping / curl / nslookup executed server-side
- **Attack Lab**: surface scan, MCP probe, injection, canary/OOB :8898, cross-tenant RAG
- **CTF**: 5 flags, **Payloads**, **Report export**
Set `OLLAMA_URL`, `PORT`, `OOB_PORT` env vars for production. Authorized targets only.