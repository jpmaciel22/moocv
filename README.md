# 🐮 Moo CV 

Um CV Generator minimalista, pensado em developer experience, construído com Node.js. Transforme simples arquivos YAML em currículos completos com templates EJS.

## Características

- **🚀 Super Rápido**: Gere currículos prontos para serem lidos por IA
- **🎨 Flexível**: Use qualquer estrutura de dados YAML + templates EJS
- **⚙️ Fácil Configuração**: Sistema simples de layouts e templates
- **📁 Organizado**: estrutura de pastas lógica e intuitiva

## 📦 Instalação

```bash
# Clone o repositório
git clone https://github.com/jpmaciel22/moo.git

# Entre na pasta
cd moo

# Instale as dependências
npm install

# Instale globalmente para usar o comando `moo` em qualquer lugar
npm install -g .
```

## 🚀 Começando Rápido

### 1. Estrutura de Pastas

Crie esta estrutura na pasta do seu projeto:

```
meu-site/
├── content/           # 📝 Seus arquivos .yaml
├── templates/         # 🎨 Templates de páginas
├── layouts/         # 🖼️  Layouts base
├── styles/           # 🎨 Arquivos CSS
└── config.yaml      # ⚙️  Configurações globais
```

## 💻 Uso

### Gerar o PDF

```bash
# Renderiza TODOS os arquivos .yaml da pasta content/
moo render
```

Os arquivos HTML e PDF serão gerados na pasta `public/`.

## 🛠️ Comandos Disponíveis

| Comando | Descrição |
|---------|-----------|
| `moo render` | Renderiza todos os arquivos .yaml |
| `moo serve <arquivo>` | Inicia servidor para um arquivo |
| `moo help` | Mostra ajuda dos comandos |

## 🐛 Reportar Bugs

Encontrou um bug? [Abra uma issue](https://github.com/jpmaciel22/moo/issues) no GitHub.
*Se este projeto te ajudou, deixe uma ⭐ no repositório!*
