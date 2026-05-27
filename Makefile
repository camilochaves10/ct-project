.PHONY: run stop logs test

run:
	docker compose up --build

stop:
	docker compose down

logs:
	docker compose logs -f

test:
	curl http://localhost:8000/health