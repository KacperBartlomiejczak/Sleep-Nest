@AGENTS.md

## Claude Code notes

- Look up FastAPI and Pydantic v2 APIs in current docs (Context7 if available) before using them; don't rely on Pydantic v1 patterns (`class Config`, `orm_mode`).
- Before adding or changing an endpoint, open `../frontend/docs/frontend-contracts.md` and match the path, fields and error codes. If the contract has to change, say so and ask instead of drifting from it.
- Don't pick the database or the mattress protocol on your own: they are TODO for the team.
