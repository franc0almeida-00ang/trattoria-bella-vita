# Trattoria Bella Vita

Site institucional em HTML, CSS e JavaScript puros (sem frameworks, sem build tools) para a
Trattoria Bella Vita, restaurante italiano tradicional em São Paulo/SP.

## Estrutura

```
trattoria-bella-vita/
├── index.html        # Página única com todas as seções
├── css/
│   └── style.css      # Estilos (tema escuro elegante, variáveis CSS, responsivo)
├── js/
│   └── script.js       # Menu mobile, scroll reveal, contadores animados, formulário demo
└── README.md
```

## Seções do site

Header fixo, Hero, contadores animados, Sobre, Cardápio, Menus (planos), Depoimentos,
Horário de Funcionamento, Contato (formulário + WhatsApp) e Footer.

## Como rodar localmente

Basta servir a pasta com um servidor HTTP simples (necessário por causa dos caminhos
relativos de CSS/JS). Com Python 3 instalado:

```bash
cd trattoria-bella-vita
python3 -m http.server 8000
```

Depois abra `http://localhost:8000` no navegador.

Nenhuma instalação de dependências é necessária — é tudo HTML/CSS/JS estático.
