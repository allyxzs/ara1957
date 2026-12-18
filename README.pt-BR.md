# ara1957 · Planejador de Alérgenos da Cozinha

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Separação, riscos de praça compartilhada e etiquetas imprimíveis para cada prato.**

## O que faz

Recebe um cardápio com alérgenos, praça e etiqueta de cada prato e monta o índice de alérgenos (qual prato contém o quê), sinaliza pares que compartilham praça com alérgenos diferentes (risco de contato cruzado), escreve a etiqueta de cada prato e um checklist de separação.

## Demo (determinística, offline)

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

Gráfico gerado pela própria ferramenta (`./bin/ara1957 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1957 serve        # http://127.0.0.1:19570
./bin/ara1957 --version
make check
```

Depois abra o endereço impresso (só 127.0.0.1). A interface é trilíngue: inglês por padrão, com seletor PT/ES e preferência salva.

## API local

| Endpoint | Description |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1957","porta":19570}` |
| `GET /api/demo` | resultado determinístico da demo |
| `POST /api/allergens` | cálculo principal, corpo JSON como `exemplo/allergens.json` |

Todos os endpoints são JSON local; nada sai da sua máquina. O servidor escuta só em 127.0.0.1.

## Testes

```bash
make check
```

Os testes cobrem o índice de alérgenos, a detecção de pares de risco, etiquetas e checklist, erros de validação, a página trilíngue (dicionários EN/PT/ES, seletor, preferência salva) e os três READMEs linkados.

## Privacidade

Local-first: sem contas, sem telemetria, sem chamadas de rede externas, zero dependências (só biblioteca padrão). Seus dados ficam na sua máquina.

## Limites honestos

Ajuda de planejamento apenas — este planejador NÃO substitui normas oficiais de alérgenos, a legislação de rotulagem nem orientação médica/profissional. Formulações mudam: confirme com fornecedores, siga as regras locais e nunca adivinhe para um cliente com alergia.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
