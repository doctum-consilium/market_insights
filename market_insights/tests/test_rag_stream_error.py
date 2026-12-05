"""Le flux du chat RAG doit signaler l'échec du LLM au lieu de se couper."""
import json

from market_insights.rag import chat


class _LLMRefuse:
    name = "litellm"

    def available(self):
        return True

    def generate_stream(self, prompt, *, system=""):
        raise RuntimeError("403 key not allowed to access model")
        yield  # pragma: no cover


def test_stream_emet_une_erreur_si_le_llm_echoue(monkeypatch):
    monkeypatch.setattr(chat, "retrieve_context", lambda *a, **k: [])
    monkeypatch.setattr(chat, "get_llm", lambda *a, **k: _LLMRefuse())

    flux = chat.rag_chat_stream(None, "AAPL", "Risques ?", llm_model="qwen2.5:0.5b")
    events = list(flux)
    names = [e.split("\n")[0].removeprefix("event: ") for e in events]

    assert "error" in names
    assert "done" not in names
    err = json.loads(events[names.index("error")].split("\n")[1].removeprefix("data: "))
    assert "403" in err["message"]
