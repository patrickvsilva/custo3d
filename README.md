# custo3d

Calculadora de custo e preço de venda para impressões 3D, pensada para os dados que o fatiador Bambu Studio mostra (gramas de modelo, purga e torre, e tempo por placa).

**Acesse:** https://patrickvsilva.github.io/custo3d/

## O que faz

- Soma várias placas de impressão: massa total, tempo de máquina e percentual de desperdício (purga + torre).
- Calcula o custo unitário: filamento, energia, desgaste da máquina, reserva de risco, mão de obra de bancada, extras e setup rateado pelo lote.
- Sugere o preço de venda em três canais (venda direta, marketplace e um personalizado) a partir da margem líquida desejada, descontando comissão, taxa fixa e imposto.
- Salva cenários para comparar lado a lado e copia um resumo em texto.

### Fórmulas

| | |
|---|---|
| Material | `massa × preço_kg / 1000` |
| Energia | `horas × potência_kW × tarifa_kWh` |
| Desgaste | `horas × depreciação_hora` |
| Custo direto | `material + energia + desgaste` |
| Risco | `custo direto × taxa_falha / 100` |
| Operacional | `min_manual × hora_técnica / 60 + extras + setup / lote` |
| Custo unitário | `custo direto + risco + operacional` |
| Preço no canal | `(custo unitário + taxa fixa) / (1 − (margem + taxa canal + imposto) / 100)` |

Se margem + taxas + imposto chegar a 95% ou mais, o canal mostra um alerta em vez do preço.

Dá para instalar como app ("Adicionar à tela inicial" no navegador do celular); depois da primeira visita funciona também sem internet.

Os parâmetros, os canais e os cenários ficam salvos no navegador (`localStorage`, chave `custo3d:v1`). Use **Exportar** e **Importar** para fazer backup ou levar para outro aparelho.

## Desenvolvimento

Um único `index.html`, com Tailwind via CDN (versão fixa) e JavaScript puro, sem build. O `sw.js` busca os arquivos do site sempre da rede e usa o cache só offline; o Tailwind vem do cache. Se mudar a lista de arquivos ou a versão do Tailwind, atualize `ASSETS`/`TAILWIND` e a versão de `CACHE` em `sw.js` (e a URL do script no `index.html`). Para rodar localmente:

```bash
python -m http.server 8001
```

Publicação: GitHub Pages, a partir da branch `main` (raiz).
