.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1957 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1957 demo
grafico:
	./bin/ara1957 grafico assets/grafico.svg
serve:
	./bin/ara1957 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1957 grafico /tmp/ara1957-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1957-grafico-check.svg
	./bin/ara1957 demo > /dev/null
	./bin/ara1957 allergens exemplo/allergens.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
