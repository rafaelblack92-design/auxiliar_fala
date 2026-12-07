# Som & Hora — PWA Educativo Offline

Oficina interativa criada para apoiar o treino em casa de:
- **Encontros consonantais com L e R** (*placa, simples, prato, estrela, bicicleta...*)
- **Dígrafos LH, CH e X com som de CH** (*coelho, folha, bolha, chuva, mochila, peixe, caixa, abacaxi...*)
- **Separação de sílabas** com diagnóstico inteligente (ex.: ajuda a evitar cortes como `on-ib-us` em vez de `ô-ni-bus`, e explica regras de `LH`, `CH`, `PL`, `PR`, `RR`, `SS`)
- **Ditado & Escrita** (montando fichas ou digitando, com comparação letra a letra)
- **Relógio Analógico Interativo** (explorar, ler as horas e girar ponteiros no toque)
- **Gerador de Folhas A4 para Imprimir** com sorteio de novos exercícios e gabarito para os pais

---

## Como usar e instalar em qualquer celular ou tablet

### Opção 1 (Recomendada): Instalar em qualquer dispositivo com funcionamento 100% offline
Para que Android e iPad/iPhone permitam instalar o PWA na tela inicial e salvar o cache offline, o app precisa ser aberto uma primeira vez em um link **HTTPS**:

1. Acesse **[app.netlify.com/drop](https://app.netlify.com/drop)** (gratuito) — ou publique a pasta no **GitHub Pages** / **Cloudflare Pages**.
2. Arraste a pasta `fala-e-hora` para lá. Em segundos você recebe um link HTTPS (você pode enviar esse link por WhatsApp para o tablet, celular ou computador).
3. Abra o link no tablet/celular:
   - **Android (Chrome):** toque no botão **📲 Instalar App** (ou no menu `⋮` → *Instalar aplicativo / Adicionar à tela inicial*).
   - **iPad / iPhone (Safari):** toque no botão **Compartilhar** → *Adicionar à Tela de Início*.
4. Depois de aberto uma vez, o app funciona **100% offline**!

### Opção 2: Testar agora no computador ou no Wi-Fi de casa
1. Dê dois cliques em `iniciar-local.bat` (ou rode `node serve.mjs` no terminal).
2. Abra `http://localhost:8080` no computador — ou use o endereço IP exibido no terminal para abrir no tablet conectado ao mesmo Wi-Fi.

> **Privacidade:** nenhum dado pessoal é coletado ou enviado para fora do dispositivo. O progresso (estrelas e aproveitamento por habilidade) fica salvo apenas no navegador local.
