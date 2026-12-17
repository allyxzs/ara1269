<p align="center"><img src="assets/demo.gif" alt="ARA 1269 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1269 logo" width="120"></p>

# ARA 1269 — Simulador de Equipos

**Prueba escenarios y costos de equipos con sliders — margen, rotación y punto de equilibrio, solo en tu máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1269/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1269 simula escenarios de equipos: tamaño del equipo, costo e ingreso mensual por persona, horizonte, rotación y costo de contratación se convierten en margen mensual, resultado neto del período, costo de reposición e ingreso de equilibrio por persona.

- Sliders de escenario
- Interfaz trilingüe EN (por defecto) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista offline, gráfico SVG del propio código

## Interfaz

![ARA 1269](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutar

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1269 demo
./bin/ara1269 simular exemplo/cenario.json
./bin/ara1269 grafico > assets/grafico.svg
./bin/ara1269 serve   # http://127.0.0.1:12690
make check
```

## Demo determinista

```text
ARA 1269 — Team Simulator (demo, 2026-12-17)
- 12 people · 6 months · cost 62,400/month · revenue 90,000/month
- margin 27,600/month (30.67%) · replacement 9,600
net 156,000 for the period · break-even 5,333/person · viable=true
```

## Ejemplo de entrada

[`exemplo/cenario.json`](exemplo/cenario.json) — datos ficticios y fijos (fecha de referencia 2026-12-17), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1269","porta":12690}` |
| GET | `/api/demo` | resumen de la demo determinista |
| POST | `/api/simular` | análisis principal (cuerpo JSON) |

## Pruebas

```bash
make test
make check   # pruebas + diff del gráfico byte a byte + demo + ejemplo
```

## Privacidad

Funciona solo en `127.0.0.1`, offline, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Una calculadora local ilustrativa con supuestos que tú escribes. No es asesoramiento financiero, contable ni de RR. HH. y no sustituye a un profesional; los costos reales incluyen impuestos, beneficios y mucho más.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
