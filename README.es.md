# ara1957 · Planificador de Alérgenos de Cocina

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Separación, riesgos de partida compartida y etiquetas imprimibles para cada plato.**

## Qué hace

Recibe un menú con alérgenos, partida y etiqueta de cada plato y construye el índice de alérgenos (qué plato contiene qué), marca pares que comparten partida con alérgenos distintos (riesgo de contacto cruzado), escribe la etiqueta de cada plato y una lista de separación.

## Demo (determinista, sin conexión)

```bash
./bin/ara1957 demo
./bin/ara1957 allergens exemplo/allergens.json
```

```json
{
  "dishes": 6,
  "allergens_count": 7,
  "risk_pairs": 2,
  "unlabeled": 1,
  "allergen_index": {
    "crustacean": [
      "Shrimp risotto"
    ],
    "egg": [
      "Egg fried rice"
    ],
    "milk": [
      "Pesto pasta",
      "Shrimp risotto"
    ],
    "peanut": [
      "Peanut slaw"
    ],
    "soy": [
      "Peanut slaw",
      "Egg fried rice"
    ],
    "tree nut": [
      "Pesto pasta"
    ],
    "wheat": [
      "Wheat bread"
    ]
  },
  "labels": [
    {
      "dish": "Pesto pasta",
      "label": "Pesto pasta — contains: milk, tree nut"
    },
    {
      "dish": "Shrimp risotto",
      "label": "Shrimp risotto — contains: crustacean, milk"
    },
    {
      "dish": "Peanut slaw",
      "label": "Peanut slaw — contains: peanut, soy"
    },
    {
      "dish": "Garden salad",
      "label": "Garden salad — no listed allergens"
    },
    {
      "dish": "Wheat bread",
      "label": "Wheat bread — contains: wheat"
    },
    {
      "dish": "Egg fried rice",
      "label": "Egg fried rice — contains: egg, soy"
    }
  ],
  "risks": [
    {
      "station": "cold",
      "dishes": [
        "Peanut slaw",
        "Garden salad"
      ],
      "note": "shared station with different allergens: clean, separate utensils, prepare the allergen-free dish first"
    },
    {
      "station": "saute",
      "dishes": [
        "Shrimp risotto",
        "Egg fried rice"
      ],
      "note": "shared station with different allergens: clean, separate utensils, prepare the allergen-free dish first"
    }
  ],
  "checklist": [
    "Print a label for every dish, including 'no listed allergens' ones",
    "Label missing for: Peanut slaw",
    "Separate boards, tongs and pans per allergen group",
    "Wash hands and change gloves between allergen groups",
    "Store allergen ingredients sealed and below allergen-free ones"
  ]
}
```

![Screenshot](assets/print.png)

Gráfico generado por la propia herramienta (`./bin/ara1957 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1957 serve        # http://127.0.0.1:19570
./bin/ara1957 --version
make check
```

Luego abre la dirección impresa (solo 127.0.0.1). La interfaz es trilingüe: inglés por defecto, con selector PT/ES y preferencia guardada.

## API local

| Endpoint | Description |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1957","porta":19570}` |
| `GET /api/demo` | resultado determinista de la demo |
| `POST /api/allergens` | cálculo principal, cuerpo JSON como `exemplo/allergens.json` |

Todos los endpoints son JSON local; nada sale de tu máquina. El servidor escucha solo en 127.0.0.1.

## Pruebas

```bash
make check
```

Las pruebas cubren el índice de alérgenos, la detección de pares de riesgo, etiquetas y lista, errores de validación, la página trilingüe (diccionarios EN/PT/ES, selector, preferencia guardada) y los tres README enlazados.

## Privacidad

Local-first: sin cuentas, sin telemetría, sin llamadas de red externas, cero dependencias (solo biblioteca estándar). Tus datos quedan en tu máquina.

## Límites honestos

Solo ayuda de planificación — este planificador NO sustituye las normas oficiales de alérgenos, la legislación de etiquetado ni la orientación médica/profesional. Las formulaciones cambian: verifica con proveedores, sigue las reglas locales y nunca adivines para un cliente con alergia.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Ver [LICENSE](LICENSE).
