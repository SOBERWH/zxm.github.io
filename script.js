// 1. 文章搜索功能
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const articleItems = document.querySelectorAll('.article-item');

// 搜索逻辑（匹配标题或描述）
function searchArticles() {
    const searchText = searchInput.value.trim().toLowerCase();
    articleItems.forEach(item => {
        const title = item.querySelector('.article-title').textContent.toLowerCase();
        const desc = item.querySelector('.article-desc').textContent.toLowerCase();
        // 包含搜索文本则显示，否则隐藏
        if (title.includes(searchText) || desc.includes(searchText)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// 按钮点击触发搜索
searchBtn.addEventListener('click', searchArticles);
// 输入框按Enter键触发搜索
searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') searchArticles();
});

// 2. 回到顶部功能
const backToTopBtn = document.getElementById('backToTop');

// 滚动时判断是否显示按钮（页面滚动超过300px显示）
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.style.display = 'block';
    } else {
        backToTopBtn.style.display = 'none';
    }
});

// 点击按钮回到顶部（平滑滚动）
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});