/**
 * Shopping List App
 * Handles state, persistence, and rendering for the Category Tracker UI.
 */

// --- State Management ---
let items = JSON.parse(localStorage.getItem('shoppingList')) || [];
let currentFilter = 'all';

// --- Constants ---
const CATEGORIES = {
    produce: { name: 'Produce', icon: '🥦' },
    dairy: { name: 'Dairy & Eggs', icon: '🥛' },
    meat: { name: 'Meat', icon: '🥩' },
    pantry: { name: 'Pantry', icon: '🥫' },
    bakery: { name: 'Bakery', icon: '🥖' },
    frozen: { name: 'Frozen', icon: '❄️' },
    household: { name: 'Household', icon: '🏠' },
    other: { name: 'Other', icon: '📦' }
};

// --- DOM Elements ---
const listContainer = document.getElementById('list-container');
const emptyState = document.getElementById('empty-state');
const addBtn = document.getElementById('add-btn');
const modal = document.getElementById('item-modal');
const itemForm = document.getElementById('item-form');
const cancelBtn = document.getElementById('cancel-btn');
const deleteBtn = document.getElementById('delete-btn');
const filterButtons = document.querySelectorAll('.category-bubble');
const clearAllBtn = document.getElementById('clear-all-btn');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    renderList();
    initEventListeners();
});

// --- Event Listeners ---
function initEventListeners() {
    // Modal Controls
    addBtn.addEventListener('click', () => openModal());
    cancelBtn.addEventListener('click', closeModal);

    // Close modal on click outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Form Submission (Add/Edit)
    itemForm.addEventListener('submit', handleFormSubmit);

    // Delete Item
    deleteBtn.addEventListener('click', handleDelete);

    // Filter Controls
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add to clicked
            e.target.classList.add('active');
            // Update filter
            currentFilter = e.target.dataset.filter;
            renderList();
        });
    });

    // Clear All (with simple confirmation)
    clearAllBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear the entire list?')) {
            items = [];
            saveData();
            renderList();
        }
    });
}

// --- Logic ---

function saveData() {
    localStorage.setItem('shoppingList', JSON.stringify(items));
}

function openModal(itemToEdit = null) {
    const modalTitle = document.getElementById('modal-title');
    const nameInput = document.getElementById('item-name');
    const detailInput = document.getElementById('item-detail');
    const idInput = document.getElementById('item-id');
    const catInputs = document.querySelectorAll('input[name="category"]');

    if (itemToEdit) {
        // Edit Mode
        modalTitle.textContent = "Edit Item";
        idInput.value = itemToEdit.id;
        nameInput.value = itemToEdit.name;
        detailInput.value = itemToEdit.detail;
        deleteBtn.style.display = 'block';

        // Select category
        catInputs.forEach(input => {
            if (input.value === itemToEdit.category) input.checked = true;
        });
    } else {
        // Add Mode
        modalTitle.textContent = "Add New Item";
        itemForm.reset();
        idInput.value = '';
        deleteBtn.style.display = 'none';

        // Default to first cat or stay on last selection (optional)
        catInputs[0].checked = true;
    }

    modal.classList.add('open');
    nameInput.focus();
}

function closeModal() {
    modal.classList.remove('open');
}

function handleFormSubmit(e) {
    e.preventDefault();

    const id = document.getElementById('item-id').value;
    const name = document.getElementById('item-name').value;
    const detail = document.getElementById('item-detail').value;
    const category = document.querySelector('input[name="category"]:checked').value;

    if (id) {
        // Update existing
        const index = items.findIndex(i => i.id === id);
        if (index > -1) {
            items[index] = { ...items[index], name, detail, category };
        }
    } else {
        // Create new
        const newItem = {
            id: Date.now().toString(),
            name,
            detail,
            category,
            completed: false,
            createdAt: Date.now()
        };
        items.unshift(newItem); // Add to top
    }

    saveData();
    renderList();
    closeModal();
}

function toggleComplete(id) {
    const item = items.find(i => i.id === id);
    if (item) {
        item.completed = !item.completed;
        saveData();
        renderList();
    }
}

function handleDelete() {
    const id = document.getElementById('item-id').value;
    if (id) {
        items = items.filter(i => i.id !== id);
        saveData();
        renderList();
        closeModal();
    }
}

// --- Rendering ---
function renderList() {
    // Clear list
    listContainer.innerHTML = '';

    if (items.length === 0) {
        listContainer.appendChild(emptyState);
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';

    // Group items by category
    const grouped = {};

    // Sort items: Uncompleted first, then Completed
    const sortedItems = [...items].sort((a, b) => a.completed - b.completed);

    sortedItems.forEach(item => {
        // Filter check
        if (currentFilter !== 'all' && item.category !== currentFilter) return;

        if (!grouped[item.category]) grouped[item.category] = [];
        grouped[item.category].push(item);
    });

    // Render groups
    // Defined order for All View, or just the single category for Filter View
    const catsToRender = currentFilter === 'all'
        ? Object.keys(CATEGORIES)
        : [currentFilter];

    let hasItems = false;

    catsToRender.forEach(catKey => {
        const groupItems = grouped[catKey];
        if (groupItems && groupItems.length > 0) {
            hasItems = true;
            const section = createCategorySection(catKey, groupItems);
            listContainer.appendChild(section);
        }
    });

    if (!hasItems && items.length > 0) {
        // List has items but not in this filter
        listContainer.innerHTML = `<div class="empty-state" style="margin-top: 40px"><p>No items in ${CATEGORIES[currentFilter].name}</p></div>`;
    }
}

function createCategorySection(catKey, groupItems) {
    const section = document.createElement('div');
    section.className = `category-section`;
    section.dataset.cat = catKey; // Help styling

    const catData = CATEGORIES[catKey];
    const leftCount = groupItems.filter(i => !i.completed).length;

    const header = document.createElement('div');
    header.className = 'cat-header';
    header.innerHTML = `
        <div class="cat-title">${catData.icon} ${catData.name}</div>
        <div class="cat-count">${leftCount} left</div>
    `;
    section.appendChild(header);

    groupItems.forEach(item => {
        const card = document.createElement('div');
        card.className = `task-card ${item.completed ? 'completed' : ''}`;

        // Single click toggles check
        // Long click or specific edit button could open edit modal
        // For simplicity: Click circle to toggle, Click text to edit

        card.innerHTML = `
            <div class="icon-box">${getCategoryIcon(item.name, catData.icon)}</div>
            <div class="text-content" onclick="window.location.href='detail.html?id=${item.id}'">
                <div class="task-name">${item.name}</div>
                <div class="task-qty">${item.detail || 'No details'}</div>
            </div>
            <div class="check-circle" onclick="toggleComplete('${item.id}')"></div>
        `;

        section.appendChild(card);
    });

    return section;
}

// Global scope helper for onclick
window.openModalById = (id) => {
    const item = items.find(i => i.id === id);
    openModal(item);
};

window.toggleComplete = toggleComplete;

function getCategoryIcon(name, defaultIcon) {
    // Smart icon matching could go here, for now return default category icon
    return defaultIcon;
}
