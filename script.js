// Header Scroll Effect
const header = document.querySelector('header');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > lastScrollTop && scrollTop > 80) {
        header.classList.add('hide');
    } else {
        header.classList.remove('hide');
    }
    lastScrollTop = scrollTop;
});

// Utility: Render Tables
function renderTable(data, tableBodyId, columns, actionCallback) {
    const tbody = document.getElementById(tableBodyId);
    if (!tbody) return;

    tbody.innerHTML = '';

    if (data.length === 0) {
        tbody.innerHTML = `<tr><td colspan="${columns.length + 1}" style="text-align:center; padding: 2rem; color: #64748b;">No results found matching your criteria.</td></tr>`;
        return;
    }

    data.forEach(item => {
        const tr = document.createElement('tr');

        columns.forEach(col => {
            const td = document.createElement('td');
            if (col.render) {
                td.innerHTML = col.render(item[col.key], item);
            } else {
                td.textContent = item[col.key];
            }
            tr.appendChild(td);
        });

        // Action Column
        const actionTd = document.createElement('td');
        const btn = document.createElement('button');
        btn.className = 'btn btn-primary';
        btn.style.padding = '0.25rem 0.75rem';
        btn.style.fontSize = '0.8rem';
        btn.innerHTML = '<i class="fas fa-eye"></i> View';
        btn.onclick = () => actionCallback(item);
        actionTd.appendChild(btn);
        tr.appendChild(actionTd);

        tbody.appendChild(tr);
    });
}

// Utility: Simple Pagination (Visual Only for this demo)
function renderPagination(containerId, totalItems, pageSize = 10) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const pages = Math.ceil(totalItems / pageSize);
    if (pages <= 1) {
        container.innerHTML = '';
        return;
    }

    let html = '';
    html += `<button class="page-btn" disabled><i class="fas fa-chevron-left"></i></button>`;
    html += `<button class="page-btn active">1</button>`;
    if (pages > 1) html += `<button class="page-btn">2</button>`;
    if (pages > 2) html += `<button class="page-btn">3</button>`;
    html += `<button class="page-btn"><i class="fas fa-chevron-right"></i></button>`;

    container.innerHTML = html;
}

// --- Page Specific Logic ---

// 1. DEG Page
if (document.getElementById('degTable')) {
    const degState = {
        data: dbData.deg,
        filtered: dbData.deg
    };

    const columns = [
        { key: 'id' },
        { key: 'name' },
        { key: 'tissue' },
        { key: 'condition' },
        { key: 'logFC', render: (val) => `<span style="font-weight:600; color: ${val > 0 ? '#166534' : '#991b1b'}">${val > 0 ? '+' : ''}${val}</span>` },
        { key: 'pVal' },
        { key: 'reg', render: (val) => `<span class="status-badge ${val === 'Up' ? 'status-up' : 'status-down'}">${val}</span>` }
    ];

    function filterDEG() {
        const tissue = document.getElementById('degTissue').value;
        const condition = document.getElementById('degCondition').value;
        const logFC = parseFloat(document.getElementById('degLogFC').value) || 0;

        degState.filtered = degState.data.filter(item => {
            const matchTissue = !tissue || item.tissue === tissue;
            const matchCond = !condition || item.condition === condition;
            const matchFC = Math.abs(item.logFC) >= logFC;
            return matchTissue && matchCond && matchFC;
        });

        renderTable(degState.filtered, 'degTableBody', columns, (item) => alert(`Details for ${item.name}:\nID: ${item.id}\nTissue: ${item.tissue}\nLogFC: ${item.logFC}`));
        renderPagination('degPagination', degState.filtered.length);
    }

    document.getElementById('degSearchBtn').addEventListener('click', filterDEG);
    document.getElementById('degResetBtn').addEventListener('click', () => {
        document.getElementById('degTissue').value = '';
        document.getElementById('degCondition').value = '';
        document.getElementById('degLogFC').value = '';
        filterDEG();
    });

    // Initial Render
    filterDEG();
}

// 2. Functional Search Page
if (document.getElementById('funcTable')) {
    const funcState = {
        data: dbData.functional,
        filtered: dbData.functional
    };

    const columns = [
        { key: 'id' },
        { key: 'name', render: (val) => `<strong>${val}</strong>` },
        { key: 'desc' },
        { key: 'go', render: (val) => `<span style="font-size: 0.85rem; color: #475569;">${val}</span>` },
        { key: 'kegg', render: (val) => `<a href="#" style="color: var(--secondary-color);">${val.split(' ')[0]}</a>` }
    ];

    function searchFunctional() {
        const query = document.getElementById('funcSearchInput').value.toLowerCase();

        funcState.filtered = funcState.data.filter(item => {
            return item.id.toLowerCase().includes(query) ||
                   item.name.toLowerCase().includes(query) ||
                   item.desc.toLowerCase().includes(query) ||
                   item.go.toLowerCase().includes(query);
        });

        renderTable(funcState.filtered, 'funcTableBody', columns, (item) => alert(`Gene Details:\n${item.desc}`));
        renderPagination('funcPagination', funcState.filtered.length);
    }

    document.getElementById('funcSearchBtn').addEventListener('click', searchFunctional);
    document.getElementById('funcSearchInput').addEventListener('keyup', (e) => {
        if (e.key === 'Enter') searchFunctional();
    });

    // Initial Render
    renderTable(funcState.data, 'funcTableBody', columns, (item) => alert(`Gene Details:\n${item.desc}`));
}

// 3. Pathway Page
if (document.getElementById('pathwayGrid')) {
    const grid = document.getElementById('pathwayGrid');

    function renderPathways(data) {
        grid.innerHTML = '';
        if (data.length === 0) {
            grid.innerHTML = '<p>No pathways found.</p>';
            return;
        }

        data.forEach(item => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="card-icon" style="background: #f0fdf4; color: #166534;"><i class="fas fa-project-diagram"></i></div>
                <h3>${item.name}</h3>
                <p style="margin-bottom: 0.5rem;"><strong>ID:</strong> ${item.id}</p>
                <p style="margin-bottom: 0.5rem;"><strong>Class:</strong> ${item.class}</p>
                <p><strong>Genes:</strong> ${item.genes} mapped</p>
                <button class="btn btn-outline" style="margin-top: 1rem; width: 100%;">View Map</button>
            `;
            card.querySelector('button').onclick = () => alert(`Opening KEGG Map for ${item.name} (${item.id})`);
            grid.appendChild(card);
        });
    }

    document.getElementById('pathwaySearchInput').addEventListener('keyup', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = dbData.pathways.filter(p => p.name.toLowerCase().includes(query) || p.id.toLowerCase().includes(query));
        renderPathways(filtered);
    });

    renderPathways(dbData.pathways);
}

// 4. Datasets Page
if (document.getElementById('datasetTable')) {
    const columns = [
        { key: 'id' },
        { key: 'title', render: (val) => `<strong>${val}</strong>` },
        { key: 'type' },
        { key: 'size' },
        { key: 'date' }
    ];

    const tbody = document.getElementById('datasetTableBody');
    // Custom render for datasets to change the action button text
    if (tbody) {
        tbody.innerHTML = '';
        dbData.datasets.forEach(item => {
            const tr = document.createElement('tr');
            columns.forEach(col => {
                const td = document.createElement('td');
                if (col.render) td.innerHTML = col.render(item[col.key]);
                else td.textContent = item[col.key];
                tr.appendChild(td);
            });

            const actionTd = document.createElement('td');
            actionTd.innerHTML = `<button class="btn btn-primary" style="padding: 0.25rem 0.75rem; font-size: 0.8rem;"><i class="fas fa-download"></i> Download</button>`;
            actionTd.querySelector('button').onclick = () => alert(`Downloading ${item.title}...`);
            tr.appendChild(actionTd);
            tbody.appendChild(tr);
        });
    }
}
