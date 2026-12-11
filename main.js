function createLotCard(lot) {
    const article = document.createElement('article');
    article.className = 'card';
    article.dataset.lotId = lot.id; 

    const header = document.createElement('div');
    header.className = 'card__header';

    const headerLeft = document.createElement('div');
    const idSpan = document.createElement('span');
    idSpan.className = 'card__id';
    idSpan.textContent = `ID: ${lot.id}`;
    const title = document.createElement('h3');
    title.className = 'card__title';
    title.textContent = lot.title;
    headerLeft.append(idSpan, title);

    const status = document.createElement('span');
    status.className = `badge badge--${lot.status}`;
    status.textContent = lot.status;
    header.append(headerLeft, status);

    const desc = document.createElement('p');
    desc.className = 'card__desc';
    desc.textContent = lot.description;

    const meta = document.createElement('div');
    meta.className = 'card__meta';

    const budget = document.createElement('span');
    budget.textContent = `${Number(lot.budget).toLocaleString('ru-RU')} ₽`;

    const tags = document.createElement('div');
    tags.className = 'card__tags';
    const catTag = document.createElement('span');
    catTag.className = 'card__tag';
    catTag.textContent = lot.category;
    tags.append(catTag);

    const dateInfo = document.createElement('time');
    dateInfo.dateTime = lot.endDate;
    dateInfo.textContent = `До: ${new Date(lot.endDate).toLocaleDateString('ru-RU')}`;

    meta.append(budget, dateInfo, tags);
    article.append(header, desc, meta);
    return article;
}

function createBidRow(bid) {
    const tr = document.createElement('tr');

    const tdId = document.createElement('td');
    tdId.setAttribute('data-label', 'ID Ставки');
    tdId.textContent = bid.id;

    const tdSupplier = document.createElement('td');
    tdSupplier.setAttribute('data-label', 'Поставщик');
    tdSupplier.textContent = bid.supplierName;

    const tdAmount = document.createElement('td');
    tdAmount.setAttribute('data-label', 'Сумма');
    tdAmount.textContent = bid.amount.toLocaleString('ru-RU');

    const tdStatus = document.createElement('td');
    tdStatus.setAttribute('data-label', 'Статус');
    const statusSpan = document.createElement('span');
    statusSpan.className = `badge badge--${bid.status}`;
    statusSpan.textContent = bid.status;
    tdStatus.appendChild(statusSpan);

    const tdDate = document.createElement('td');
    tdDate.setAttribute('data-label', 'Дата подачи');
    const timeEl = document.createElement('time');
    timeEl.dateTime = bid.submissionDate;
    timeEl.textContent = new Date(bid.submissionDate).toLocaleDateString('ru-RU');
    tdDate.appendChild(timeEl);

    tr.append(tdId, tdSupplier, tdAmount, tdStatus, tdDate);
    return tr;
}

document.addEventListener('DOMContentLoaded', () => {

    const lotsContainer = document.getElementById('lots-container');
    const docsContainer = document.getElementById('docs-container');
    const bidsTbody = document.getElementById('bids-tbody');
    const modal = document.getElementById('modal');
    const bidForm = document.getElementById('bid-form');
    const toastContainer = document.getElementById('toast-container');
    
    const searchInput = document.getElementById('search-input');
    const statusFilter = document.getElementById('status-filter');
    const categoryCheckboxes = document.querySelectorAll('input[name="category"]');
    const resetFiltersBtn = document.getElementById('reset-filters');
    
    const burgerBtn = document.getElementById('burger-btn');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');

    const themeSelect = document.getElementById('theme-select');
    const accentPicker = document.getElementById('accent-picker');

    lotsContainer.addEventListener('click', (e) => {
        const card = e.target.closest('.card');
        if (card && card.dataset.lotId) {
            const lotId = card.dataset.lotId;
            const lot = lots.find(l => l.id === lotId);
            if (lot) 
                openModal(lot);
        }
    });

    const tabs = document.querySelectorAll('[role="tab"]');
    const panels = document.querySelectorAll('[role="tabpanel"]');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => switchTab(tab));
        tab.addEventListener('keydown', (e) => {
            let index = Array.from(tabs).indexOf(e.target);
            if (e.key === 'ArrowRight') {
                index = (index + 1) % tabs.length;
                tabs[index].focus();
                switchTab(tabs[index]);
                e.preventDefault();
            } else if (e.key === 'ArrowLeft') {
                index = (index - 1 + tabs.length) % tabs.length;
                tabs[index].focus();
                switchTab(tabs[index]);
                e.preventDefault();
            }
        });
    });

    function switchTab(selectedTab) {
        tabs.forEach(t => { 
            t.setAttribute('aria-selected', 'false'); 
            t.setAttribute('tabindex', '-1'); 
            t.classList.remove('active'); 
        });
        panels.forEach(p => p.hidden = true);

        selectedTab.setAttribute('aria-selected', 'true');
        selectedTab.setAttribute('tabindex', '0');
        selectedTab.classList.add('active');
        
        const panelId = selectedTab.getAttribute('aria-controls');
        document.getElementById(panelId).hidden = false;
    }

    function renderDocs() {
        docsContainer.innerHTML = '';
        documents.forEach(doc => {
            const item = document.createElement('div');
            item.className = 'accordion__item';

            const header = document.createElement('button');
            header.className = 'accordion__header';
            header.setAttribute('aria-expanded', 'false');
            header.innerHTML = `<span>${doc.title} (${doc.type.toUpperCase()})</span> <span class="accordion__icon">▼</span>`;
            
            const content = document.createElement('div');
            content.className = 'accordion__content';
            content.innerHTML = `
                <p><strong>Размер:</strong> ${doc.fileSize}</p>
                <p><strong>Загружен:</strong> ${new Date(doc.uploadDate).toLocaleDateString('ru-RU')}</p>
                <p><strong>Статус:</strong> ${doc.status}</p>
            `;

            header.addEventListener('click', () => {
                const isExpanded = header.getAttribute('aria-expanded') === 'true';
                header.setAttribute('aria-expanded', !isExpanded);
            });

            item.append(header, content);
            docsContainer.appendChild(item);
        });
    }

    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast--${type}`;
        toast.textContent = message;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('fade-out');
            toast.addEventListener('animationend', () => toast.remove());
        }, 3000);
    }

    function showSkeletons() {
        lotsContainer.innerHTML = '';
        for (let i = 0; i < 6; i++) {
            const skel = document.createElement('div');
            skel.className = 'skeleton-card';
            skel.innerHTML = `
                <div class="skeleton-line skeleton-line--title"></div>
                <div class="skeleton-line skeleton-line--text"></div>
                <div class="skeleton-line skeleton-line--text"></div>
                <div class="skeleton-line skeleton-line--short"></div>
            `;
            lotsContainer.appendChild(skel);
        }
    }

    function renderEmptyState(container) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state__icon">🔍</div>
                <h3>Ничего не найдено</h3>
                <p>Попробуйте изменить параметры поиска или фильтры.</p>
            </div>
        `;
    }

    function renderLots(data) {
        lotsContainer.innerHTML = '';
        if (data.length === 0) {
            renderEmptyState(lotsContainer);
            return;
        }
        data.forEach(lot => {
            const card = createLotCard(lot);
            lotsContainer.appendChild(card);
        });
    }

    function openModal(lot) {
        document.getElementById('modal-title').textContent = 'Оставить ставку';
        document.getElementById('modal-lot-name').textContent = lot.title;
        
        bidForm.reset();
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
        document.querySelectorAll('.form-group input').forEach(el => el.classList.remove('invalid', 'valid'));
        
        modal.showModal();
        document.body.style.overflow = 'hidden';
        document.getElementById('bid-amount').focus();
    }

    function closeModal() {
        modal.close();
        document.body.style.overflow = '';
    }

    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('modal-cancel').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    modal.addEventListener('cancel', (e) => { e.preventDefault(); closeModal(); });

    const bidAmount = document.getElementById('bid-amount');
    const bidEmail = document.getElementById('bid-email');

    function validateBidField(input, errorEl, condition, message) {
        if (!condition) {
            input.classList.add('invalid');
            input.classList.remove('valid');
            errorEl.textContent = message;
            return false;
        } else {
            input.classList.remove('invalid');
            input.classList.add('valid');
            errorEl.textContent = '';
            return true;
        }
    }

    bidForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const isAmountValid = validateBidField(bidAmount, document.getElementById('error-amount'), parseInt(bidAmount.value) >= 1000, 'Сумма должна быть не менее 1000 ₽');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isEmailValid = validateBidField(bidEmail, document.getElementById('error-email'), emailRegex.test(bidEmail.value), 'Введите корректный email');

        if (isAmountValid && isEmailValid) {
            closeModal();
            showToast('Ставка успешно отправлена!', 'success');
        }
    });

    bidAmount.addEventListener('input', () => validateBidField(bidAmount, document.getElementById('error-amount'), parseInt(bidAmount.value) >= 1000, 'Сумма должна быть не менее 1000 ₽'));
    bidEmail.addEventListener('input', () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        validateBidField(bidEmail, document.getElementById('error-email'), emailRegex.test(bidEmail.value), 'Введите корректный email');
    });

    function applyFilters() {
        const query = searchInput.value.toLowerCase();
        const status = statusFilter.value;
        const selectedCategories = Array.from(categoryCheckboxes).filter(cb => cb.checked).map(cb => cb.value);

        const filtered = lots.filter(lot => {
            const matchesSearch = String(lot.title).toLowerCase().includes(query);
            const matchesStatus = status === 'all' || lot.status === status;
            const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(lot.category);
            return matchesSearch && matchesStatus && matchesCategory;
        });

        showSkeletons();
        setTimeout(() => renderLots(filtered), 500);
    }

    searchInput.addEventListener('input', applyFilters);
    statusFilter.addEventListener('change', applyFilters);
    categoryCheckboxes.forEach(cb => cb.addEventListener('change', applyFilters));
    
    resetFiltersBtn.addEventListener('click', () => {
        setTimeout(applyFilters, 10);
    });

    themeSelect.addEventListener('change', (e) => {
        document.documentElement.setAttribute('data-theme', e.target.value);
        localStorage.setItem('theme', e.target.value);
    });
    
    accentPicker.addEventListener('input', (e) => {
        const hex = e.target.value;
        localStorage.setItem('accentColor', hex);
        document.documentElement.style.setProperty('--accent-color', hex);
        
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        document.documentElement.style.setProperty('--accent-rgb', `${r}, ${g}, ${b}`);
    });

    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    themeSelect.value = currentTheme;
    const savedAccent = localStorage.getItem('accentColor');
    if (savedAccent) accentPicker.value = savedAccent;

    burgerBtn.addEventListener('click', () => {
        const isExpanded = burgerBtn.getAttribute('aria-expanded') === 'true';
        burgerBtn.setAttribute('aria-expanded', !isExpanded);
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
        burgerBtn.classList.toggle('active');
    });
    
    overlay.addEventListener('click', () => {
        burgerBtn.setAttribute('aria-expanded', 'false');
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        burgerBtn.classList.remove('active');
    });

    const table = document.getElementById('bids-table');
    const headers = table.querySelectorAll('th');
    let sortDirection = 1;

    headers.forEach((header, index) => {
        header.addEventListener('click', () => {
            headers.forEach(h => h.classList.remove('sort-asc', 'sort-desc'));
            header.classList.toggle('sort-asc', sortDirection === 1);
            header.classList.toggle('sort-desc', sortDirection === -1);

            const sortedBids = [...bids].sort((a, b) => {
                let valA, valB;
                switch(index) {
                    case 0: valA = a.id; valB = b.id; break;
                    case 1: valA = a.supplierName; valB = b.supplierName; break;
                    case 2: valA = a.amount; valB = b.amount; break;
                    case 3: valA = a.status; valB = b.status; break;
                    case 4: valA = new Date(a.submissionDate); valB = new Date(b.submissionDate); break;
                }
                if (valA < valB) return -1 * sortDirection;
                if (valA > valB) return 1 * sortDirection;
                return 0;
            });
            
            bidsTbody.innerHTML = '';
            sortedBids.forEach(bid => bidsTbody.appendChild(createBidRow(bid)));
            sortDirection *= -1;
        });
    });

    showSkeletons();
    setTimeout(() => renderLots(lots), 800);
    renderDocs();
    bids.forEach(bid => bidsTbody.appendChild(createBidRow(bid)));
});