# ==============================
# Supabase Makefile (最小セット)
# ==============================
SHELL := /bin/bash
SUPABASE := npx -y supabase@latest

# プロジェクト参照ID (ダッシュボードに表示される "Project ref")
STG_REF  ?= $(STG_PROJECT_REF)
PROD_REF ?= $(PROD_PROJECT_REF)

# ------------------------------
# ローカル操作
# ------------------------------
.PHONY: start stop
start:
	$(SUPABASE) start

stop:
	$(SUPABASE) stop

# ------------------------------
# デプロイ操作
# ------------------------------
.PHONY: db-push-stg db-push-prod
db-push-stg:
	@if [ -z "$(STG_REF)" ]; then echo "STG_REF未設定"; exit 1; fi
	$(SUPABASE) link --project-ref $(STG_REF)
	$(SUPABASE) db push

db-push-prod:
	@if [ -z "$(PROD_REF)" ]; then echo "PROD_REF未設定"; exit 1; fi
	$(SUPABASE) link --project-ref $(PROD_REF)
	$(SUPABASE) db push

# 単体関数をデプロイ（例: make deploy-func FN=hello ENV=stg）
.PHONY: deploy-func
deploy-func:
	@if [ -z "$(FN)" ]; then echo "FN=<function name> を指定"; exit 1; fi
	@if [ "$(ENV)" = "prod" ]; then \
	  $(SUPABASE) link --project-ref $(PROD_REF); \
	else \
	  $(SUPABASE) link --project-ref $(STG_REF); \
	fi
	$(SUPABASE) functions deploy $(FN)
