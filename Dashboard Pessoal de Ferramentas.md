# Dashboard Pessoal de Ferramentas

Um dashboard dinâmico e responsivo para organizar e acessar suas ferramentas desenvolvidas de forma fácil e intuitiva.

## 🚀 Características

- **Interface Moderna**: Design elegante com gradientes e animações suaves
- **Totalmente Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Dinâmico**: Adicione e remova ferramentas facilmente
- **Persistência Local**: Seus dados são salvos no navegador (localStorage)
- **Exportação/Importação**: Faça backup e restaure seus dados
- **Ícones Inteligentes**: Ícones automáticos baseados no nome da ferramenta
- **Validação**: Formulários com validação completa
- **Feedback Visual**: Notificações e animações para melhor experiência

## 📋 Funcionalidades

### ✅ Adicionar Ferramentas
- Preencha o título e URL da ferramenta
- Validação automática de URLs
- Prevenção de duplicatas
- Ícones automáticos baseados no nome

### 🗑️ Remover Ferramentas
- Botão de remoção que aparece ao passar o mouse
- Confirmação antes da exclusão
- Feedback visual da ação

### 💾 Backup e Restauração
- **Exportar**: Baixe seus dados em formato JSON
- **Importar**: Restaure dados de um arquivo JSON

### 🎨 Design Responsivo
- Layout em grid que se adapta ao tamanho da tela
- Animações e transições suaves
- Efeitos visuais modernos (glassmorphism)

## 🛠️ Como Usar

### Hospedagem no GitHub Pages

1. **Faça fork ou clone este repositório**
2. **Ative o GitHub Pages**:
   - Vá em Settings > Pages
   - Selecione "Deploy from a branch"
   - Escolha "main" branch e "/ (root)"
   - Clique em "Save"

3. **Acesse seu dashboard**:
   - URL: `https://seuusuario.github.io/nome-do-repositorio`

### Uso Local

1. **Clone o repositório**:
   ```bash
   git clone https://github.com/seuusuario/dashboard-ferramentas.git
   cd dashboard-ferramentas
   ```

2. **Abra o arquivo index.html** no seu navegador ou use um servidor local:
   ```bash
   python -m http.server 8000
   # Acesse: http://localhost:8000
   ```

## 📁 Estrutura do Projeto

```
dashboard-ferramentas/
├── index.html          # Página principal
├── style.css          # Estilos e design
├── script.js          # Funcionalidades JavaScript
└── README.md          # Este arquivo
```

## 🎯 Ferramentas Pré-configuradas

O dashboard vem com algumas ferramentas de exemplo:
- **Gerador de Contratos** (📄)
- **Gerenciador da Fazenda** (🌾)
- **Escala Operacional** (📅)
- **Portal DNIZ** (🌐)

## 🔧 Personalização

### Ícones Automáticos
O sistema detecta automaticamente o tipo de ferramenta baseado no nome:
- `contrato` → 📄
- `fazenda`, `gerenciador` → 🌾
- `escala`, `operacional` → 📅
- `portal` → 🌐
- `api` → 🔌
- `dashboard` → 📊
- `sistema` → 💻
- Padrão → 🔧

### Cores e Estilo
Edite o arquivo `style.css` para personalizar:
- Gradientes de fundo
- Cores dos cards
- Animações
- Tipografia

## 💡 Dicas de Uso

1. **URLs Válidas**: Sempre use URLs completas (com https://)
2. **Nomes Descritivos**: Use nomes claros para facilitar a organização
3. **Backup Regular**: Exporte seus dados periodicamente
4. **Organização**: Mantenha apenas ferramentas que você usa regularmente

## 🔒 Privacidade

- Todos os dados são armazenados localmente no seu navegador
- Nenhuma informação é enviada para servidores externos
- Você tem controle total sobre seus dados

## 🆘 Solução de Problemas

### Dados Perdidos
- Use a função "Importar Dados" com um backup anterior
- Verifique se o localStorage do navegador não foi limpo

### Layout Quebrado
- Limpe o cache do navegador
- Verifique se todos os arquivos estão no mesmo diretório

### Funcionalidades Não Funcionam
- Verifique se o JavaScript está habilitado
- Abra o console do navegador (F12) para ver erros

## 📝 Licença

Este projeto é de código aberto. Sinta-se livre para usar, modificar e distribuir.

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir melhorias
- Enviar pull requests

---

**Desenvolvido com ❤️ para facilitar o acesso às suas ferramentas!**

