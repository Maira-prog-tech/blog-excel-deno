// API Configuration
const API_BASE_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:8000' 
    : 'https://blog-excel-deno-api.deno.dev';

// DOM Elements
const articleForm = document.getElementById('articleForm');
const titleInput = document.getElementById('title');
const contentInput = document.getElementById('content');
const articlesContainer = document.getElementById('articlesContainer');
const refreshBtn = document.getElementById('refreshBtn');
const submitText = document.getElementById('submitText');
const cancelEditBtn = document.getElementById('cancelEdit');
const notification = document.getElementById('notification');
const deleteModal = document.getElementById('deleteModal');
const confirmDeleteBtn = document.getElementById('confirmDelete');
const cancelDeleteBtn = document.getElementById('cancelDelete');

// State
let isEditing = false;
let editingArticleId = null;
let articleToDelete = null;

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadArticles();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    articleForm.addEventListener('submit', handleFormSubmit);
    refreshBtn.addEventListener('click', loadArticles);
    cancelEditBtn.addEventListener('click', cancelEdit);
    confirmDeleteBtn.addEventListener('click', confirmDelete);
    cancelDeleteBtn.addEventListener('click', closeDeleteModal);
    deleteModal.addEventListener('click', (e) => {
        if (e.target === deleteModal) closeDeleteModal();
    });
}

// API Functions
async function apiRequest(endpoint, options = {}) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('API request failed:', error);
        throw error;
    }
}

async function getArticles() {
    return await apiRequest('/articles');
}

async function createArticle(articleData) {
    return await apiRequest('/articles', {
        method: 'POST',
        body: JSON.stringify(articleData)
    });
}

async function updateArticle(id, articleData) {
    return await apiRequest(`/articles/${id}`, {
        method: 'PUT',
        body: JSON.stringify(articleData)
    });
}

async function deleteArticle(id) {
    return await apiRequest(`/articles/${id}`, {
        method: 'DELETE'
    });
}

// UI Functions
function showNotification(message, type = 'success') {
    const notificationIcon = notification.querySelector('.notification-icon');
    const notificationMessage = notification.querySelector('.notification-message');
    
    notification.className = `notification ${type}`;
    notificationMessage.textContent = message;
    
    if (type === 'success') {
        notificationIcon.className = 'notification-icon fas fa-check-circle';
    } else if (type === 'error') {
        notificationIcon.className = 'notification-icon fas fa-exclamation-circle';
    }
    
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 4000);
}

function showLoading() {
    articlesContainer.innerHTML = `
        <div class="loading">
            <i class="fas fa-spinner fa-spin"></i>
            Загрузка статей...
        </div>
    `;
}

function showEmptyState() {
    articlesContainer.innerHTML = `
        <div class="empty-state">
            <i class="fas fa-file-alt"></i>
            <p>Пока нет статей</p>
            <p>Создайте первую статью, используя форму слева</p>
        </div>
    `;
}

function renderArticles(articles) {
    if (articles.length === 0) {
        showEmptyState();
        return;
    }

    const articlesHTML = articles.map(article => `
        <div class="article-item" data-id="${article.id}">
            <div class="article-header">
                <h3 class="article-title">${escapeHtml(article.title)}</h3>
                <span class="article-id">ID: ${article.id}</span>
            </div>
            <div class="article-content">
                ${escapeHtml(article.content)}
            </div>
            <div class="article-actions">
                <button class="btn btn-edit" onclick="editArticle(${article.id})">
                    <i class="fas fa-edit"></i>
                    Редактировать
                </button>
                <button class="btn btn-delete" onclick="showDeleteModal(${article.id}, '${escapeHtml(article.title)}')">
                    <i class="fas fa-trash"></i>
                    Удалить
                </button>
            </div>
        </div>
    `).join('');

    articlesContainer.innerHTML = articlesHTML;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Form Functions
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();
    
    if (!title || !content) {
        showNotification('Пожалуйста, заполните все поля', 'error');
        return;
    }

    const submitButton = e.target.querySelector('button[type="submit"]');
    const originalText = submitText.textContent;
    
    try {
        submitButton.disabled = true;
        submitText.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Сохранение...';
        
        if (isEditing) {
            await updateArticle(editingArticleId, { title, content });
            showNotification('Статья успешно обновлена!');
            cancelEdit();
        } else {
            await createArticle({ title, content });
            showNotification('Статья успешно создана!');
        }
        
        articleForm.reset();
        await loadArticles();
        
    } catch (error) {
        console.error('Error saving article:', error);
        showNotification('Ошибка при сохранении статьи', 'error');
    } finally {
        submitButton.disabled = false;
        submitText.textContent = originalText;
    }
}

function editArticle(id) {
    const articleElement = document.querySelector(`[data-id="${id}"]`);
    if (!articleElement) return;
    
    const title = articleElement.querySelector('.article-title').textContent;
    const content = articleElement.querySelector('.article-content').textContent;
    
    titleInput.value = title;
    contentInput.value = content;
    
    isEditing = true;
    editingArticleId = id;
    
    submitText.textContent = 'Обновить статью';
    cancelEditBtn.style.display = 'inline-flex';
    
    // Scroll to form
    document.querySelector('.create-section').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
    
    titleInput.focus();
}

function cancelEdit() {
    isEditing = false;
    editingArticleId = null;
    
    articleForm.reset();
    submitText.textContent = 'Создать статью';
    cancelEditBtn.style.display = 'none';
}

// Delete Functions
function showDeleteModal(id, title) {
    articleToDelete = id;
    const titlePreview = deleteModal.querySelector('.article-title-preview');
    titlePreview.textContent = `"${title}"`;
    deleteModal.classList.add('show');
}

function closeDeleteModal() {
    articleToDelete = null;
    deleteModal.classList.remove('show');
}

async function confirmDelete() {
    if (!articleToDelete) return;
    
    const originalText = confirmDeleteBtn.innerHTML;
    
    try {
        confirmDeleteBtn.disabled = true;
        confirmDeleteBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Удаление...';
        
        await deleteArticle(articleToDelete);
        showNotification('Статья успешно удалена!');
        closeDeleteModal();
        await loadArticles();
        
        // Cancel edit if we're editing the deleted article
        if (isEditing && editingArticleId === articleToDelete) {
            cancelEdit();
        }
        
    } catch (error) {
        console.error('Error deleting article:', error);
        showNotification('Ошибка при удалении статьи', 'error');
    } finally {
        confirmDeleteBtn.disabled = false;
        confirmDeleteBtn.innerHTML = originalText;
    }
}

// Load Articles
async function loadArticles() {
    const originalRefreshIcon = refreshBtn.querySelector('i');
    
    try {
        showLoading();
        originalRefreshIcon.classList.add('fa-spin');
        
        const articles = await getArticles();
        renderArticles(articles);
        
    } catch (error) {
        console.error('Error loading articles:', error);
        articlesContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-exclamation-triangle"></i>
                <p>Ошибка загрузки статей</p>
                <p>Проверьте подключение к серверу</p>
                <button class="btn btn-primary" onclick="loadArticles()">
                    <i class="fas fa-sync-alt"></i>
                    Попробовать снова
                </button>
            </div>
        `;
        showNotification('Ошибка загрузки статей', 'error');
    } finally {
        originalRefreshIcon.classList.remove('fa-spin');
    }
}

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
    // Escape key to close modal or cancel edit
    if (e.key === 'Escape') {
        if (deleteModal.classList.contains('show')) {
            closeDeleteModal();
        } else if (isEditing) {
            cancelEdit();
        }
    }
    
    // Ctrl/Cmd + Enter to submit form
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        if (document.activeElement === titleInput || document.activeElement === contentInput) {
            articleForm.dispatchEvent(new Event('submit'));
        }
    }
});

// Auto-save draft (optional feature)
let draftTimer;
function saveDraft() {
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();
    
    if (title || content) {
        localStorage.setItem('articleDraft', JSON.stringify({ title, content }));
    }
}

function loadDraft() {
    const draft = localStorage.getItem('articleDraft');
    if (draft && !isEditing) {
        const { title, content } = JSON.parse(draft);
        if (title || content) {
            titleInput.value = title;
            contentInput.value = content;
        }
    }
}

function clearDraft() {
    localStorage.removeItem('articleDraft');
}

// Auto-save draft on input
titleInput.addEventListener('input', () => {
    clearTimeout(draftTimer);
    draftTimer = setTimeout(saveDraft, 1000);
});

contentInput.addEventListener('input', () => {
    clearTimeout(draftTimer);
    draftTimer = setTimeout(saveDraft, 1000);
});

// Load draft on page load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(loadDraft, 100);
});

// Clear draft on successful submission
articleForm.addEventListener('submit', () => {
    setTimeout(clearDraft, 1000);
});
