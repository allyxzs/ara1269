<p align="center"><img src="assets/demo.gif" alt="ARA 1269 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1269 logo" width="120"></p>

# ARA 1269 — Simulador de Equipes

**Teste cenários e custos de equipes com sliders — margem, rotatividade e ponto de equilíbrio, só na sua máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1269/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1269 simula cenários de equipes: tamanho do time, custo e receita mensal por pessoa, horizonte, rotatividade e custo de contratação viram margem mensal, resultado líquido do período, custo de reposição e receita de equilíbrio por pessoa.

- Sliders de cenário
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline, gráfico SVG do próprio código

## Interface

![ARA 1269](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1269 demo
./bin/ara1269 simular exemplo/cenario.json
./bin/ara1269 grafico > assets/grafico.svg
./bin/ara1269 serve   # http://127.0.0.1:12690
make check
```

## Demo determinística

```text
ARA 1269 — Team Simulator (demo, 2026-12-17)
- 12 people · 6 months · cost 62,400/month · revenue 90,000/month
- margin 27,600/month (30.67%) · replacement 9,600
net 156,000 for the period · break-even 5,333/person · viable=true
```

## Exemplo de entrada

[`exemplo/cenario.json`](exemplo/cenario.json) — dados fictícios e fixos (data de referência 2026-12-17), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1269","porta":12690}` |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/simular` | análise principal (corpo JSON) |

## Testes

```bash
make test
make check   # testes + diff do gráfico byte a byte + demo + exemplo
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

Uma calculadora local ilustrativa com premissas que você digita. Não é aconselhamento financeiro, contábil ou de RH e não substitui um profissional; custos reais incluem impostos, benefícios e muito mais.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
