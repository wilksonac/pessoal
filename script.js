document.addEventListener('DOMContentLoaded', () => {
    const toolsList = document.getElementById('tools-list');
    const addToolForm = document.getElementById('add-tool-form');
    const toolTitleInput = document.getElementById('tool-title');
    const toolUrlInput = document.getElementById('tool-url');

    // Ícones para diferentes tipos de ferramentas
    const getIcon = (title) => {
        const titleLower = title.toLowerCase();
        if (titleLower.includes('contrato')) return '📄';
        if (titleLower.includes('fazenda') || titleLower.includes('gerenciador')) return '🌾';
        if (titleLower.includes('escala') || titleLower.includes('operacional')) return '📅';
        if (titleLower.includes('portal')) return '🌐';
        if (titleLower.includes('api')) return '🔌';
        if (titleLower.includes('dashboard')) return '📊';
        if (titleLower.includes('sistema')) return '💻';
        return '🔧'; // Ícone padrão para ferramentas
    };

    let tools = [
        { title: 'GERADOR DE CONTRATOS', url: 'https://wilksonac.github.io/contratos' },
        { title: 'GERENCIADOR DA FAZENDA', url: 'https://gernavsbiz.github.io/fazendawmdejesus/' },
        { title: 'ESCALA OPERACIONAL', url: 'https://gernavsbiz.github.io/escaladniz/' },
        { title: 'PORTAL DNIZ', url: 'https://navbrasilgovbr.sharepoint.com/teams/DNBSBIZ/SitePages/Home.aspx' }
    ];

    // Carregar ferramentas do localStorage se existirem
    const savedTools = localStorage.getItem('dashboardTools');
    if (savedTools) {
        try {
            tools = JSON.parse(savedTools);
        } catch (e) {
            console.error('Erro ao carregar dados salvos:', e);
            saveTools(); // Salvar dados padrão
        }
    } else {
        saveTools(); // Salvar dados iniciais
    }

    function saveTools() {
        localStorage.setItem('dashboardTools', JSON.stringify(tools));
    }

    function isValidUrl(string) {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    }

    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        const style = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 10px;
            color: white;
            font-weight: 600;
            z-index: 1000;
            animation: slideIn 0.3s ease;
            ${type === 'success' ? 'background: linear-gradient(45deg, #28a745, #20c997);' : 'background: linear-gradient(45deg, #dc3545, #fd7e14);'}
        `;
        
        notification.style.cssText = style;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    function renderTools() {
        toolsList.innerHTML = '';
        
        if (tools.length === 0) {
            toolsList.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: rgba(255,255,255,0.7);">
                    <div style="font-size: 3em; margin-bottom: 20px;">🔧</div>
                    <h3>Nenhuma ferramenta adicionada ainda</h3>
                    <p>Use o formulário abaixo para adicionar suas primeiras ferramentas!</p>
                </div>
            `;
            return;
        }
        
        tools.forEach((tool, index) => {
            const toolItem = document.createElement('div');
            toolItem.classList.add('tool-item');
            toolItem.innerHTML = `
                <div class="icon">${getIcon(tool.title)}</div>
                <h3>${tool.title}</h3>
                <a href="${tool.url}" target="_blank" rel="noopener noreferrer">Acessar Ferramenta</a>
                <button class="delete-btn" onclick="deleteTool(${index})" title="Remover ferramenta">🗑️</button>
            `;
            toolsList.appendChild(toolItem);
        });
    }

    // Função global para deletar ferramenta
    window.deleteTool = (index) => {
        if (confirm('Tem certeza que deseja remover esta ferramenta?')) {
            const removedTool = tools[index];
            tools.splice(index, 1);
            saveTools();
            renderTools();
            showNotification(`Ferramenta "${removedTool.title}" removida com sucesso!`);
        }
    };

    // Função para exportar dados
    window.exportData = () => {
        const dataStr = JSON.stringify(tools, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'dashboard-tools.json';
        link.click();
        URL.revokeObjectURL(url);
        showNotification('Dados exportados com sucesso!');
    };

    // Função para importar dados
    window.importData = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    try {
                        const importedTools = JSON.parse(e.target.result);
                        if (Array.isArray(importedTools)) {
                            tools = importedTools;
                            saveTools();
                            renderTools();
                            showNotification('Dados importados com sucesso!');
                        } else {
                            showNotification('Formato de arquivo inválido!', 'error');
                        }
                    } catch (error) {
                        showNotification('Erro ao importar arquivo!', 'error');
                    }
                };
                reader.readAsText(file);
            }
        };
        input.click();
    };

    addToolForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = toolTitleInput.value.trim();
        const url = toolUrlInput.value.trim();
        
        // Validações
        if (!title) {
            showNotification('Por favor, insira um título para a ferramenta!', 'error');
            toolTitleInput.focus();
            return;
        }
        
        if (!url) {
            showNotification('Por favor, insira uma URL para a ferramenta!', 'error');
            toolUrlInput.focus();
            return;
        }
        
        if (!isValidUrl(url)) {
            showNotification('Por favor, insira uma URL válida!', 'error');
            toolUrlInput.focus();
            return;
        }
        
        // Verificar se já existe uma ferramenta com o mesmo título ou URL
        const existingTool = tools.find(tool => 
            tool.title.toLowerCase() === title.toLowerCase() || 
            tool.url === url
        );
        
        if (existingTool) {
            showNotification('Já existe uma ferramenta com este título ou URL!', 'error');
            return;
        }
        
        const newTool = { title, url };
        tools.push(newTool);
        saveTools();
        renderTools();
        toolTitleInput.value = '';
        toolUrlInput.value = '';
        
        showNotification(`Ferramenta "${title}" adicionada com sucesso!`);
        
        // Animação de sucesso no botão
        const button = addToolForm.querySelector('button[type="submit"]');
        const originalText = button.textContent;
        button.textContent = 'Adicionado! ✓';
        button.disabled = true;
        
        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
        }, 2000);
    });

    // Adicionar estilos dinâmicos
    const style = document.createElement('style');
    style.textContent = `
        .delete-btn {
            position: absolute;
            top: 10px;
            right: 10px;
            background: rgba(220, 53, 69, 0.8);
            border: none;
            border-radius: 50%;
            width: 30px;
            height: 30px;
            cursor: pointer;
            font-size: 0.8em;
            transition: all 0.3s ease;
            opacity: 0;
        }
        
        .tool-item:hover .delete-btn {
            opacity: 1;
        }
        
        .delete-btn:hover {
            background: rgba(220, 53, 69, 1);
            transform: scale(1.1);
        }
        
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .export-import-buttons {
            text-align: center;
            margin-top: 30px;
            padding-top: 30px;
            border-top: 1px solid rgba(255,255,255,0.2);
        }
        
        .export-import-buttons button {
            background: rgba(255,255,255,0.1);
            color: white;
            border: 1px solid rgba(255,255,255,0.3);
            padding: 10px 20px;
            margin: 0 10px;
            border-radius: 20px;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .export-import-buttons button:hover {
            background: rgba(255,255,255,0.2);
            transform: translateY(-2px);
        }
    `;
    document.head.appendChild(style);

    // Adicionar botões de exportar/importar
    const exportImportDiv = document.createElement('div');
    exportImportDiv.className = 'export-import-buttons';
    exportImportDiv.innerHTML = `
        <button onclick="exportData()">📤 Exportar Dados</button>
        <button onclick="importData()">📥 Importar Dados</button>
    `;
    document.querySelector('#add-tool').appendChild(exportImportDiv);

    renderTools();
});


