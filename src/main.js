import './style.css'

// Данные о цветах
const flowers = [
    {
        id: 1,
        name: "Роза",
        latinName: "Rosa",
        family: "Розовые",
        color: "Красный",
        bloomingSeason: "Лето",
        careLevel: "Средний",
        watering: "Умеренный",
        light: "Солнечно",
        description: "Королева цветов, символ любви и красоты. Требует регулярного ухода.",
        rating: 5,
        image: "🌹",
        featured: true
    },
    {
        id: 2,
        name: "Тюльпан",
        latinName: "Tulipa",
        family: "Лилейные",
        color: "Разноцветный",
        bloomingSeason: "Весна",
        careLevel: "Легкий",
        watering: "Умеренный",
        light: "Солнечно",
        description: "Весенний цветок, символ Голландии. Отлично подходит для начинающих.",
        rating: 4,
        image: "🌷",
        featured: true
    },
    {
        id: 3,
        name: "Орхидея",
        latinName: "Orchidaceae",
        family: "Орхидные",
        color: "Фиолетовый",
        bloomingSeason: "Круглый год",
        careLevel: "Сложный",
        watering: "Умеренный",
        light: "Рассеянный",
        description: "Экзотический цветок, требующий особых условий влажности.",
        rating: 3,
        image: "🌸",
        featured: true
    },
    {
        id: 4,
        name: "Лаванда",
        latinName: "Lavandula",
        family: "Яснотковые",
        color: "Фиолетовый",
        bloomingSeason: "Лето",
        careLevel: "Легкий",
        watering: "Редкий",
        light: "Солнечно",
        description: "Ароматное растение с успокаивающими свойствами. Засухоустойчиво.",
        rating: 5,
        image: "💜",
        featured: false
    },
    {
        id: 5,
        name: "Подсолнух",
        latinName: "Helianthus",
        family: "Астровые",
        color: "Желтый",
        bloomingSeason: "Лето-Осень",
        careLevel: "Легкий",
        watering: "Умеренный",
        light: "Солнечно",
        description: "Солнечный цветок, всегда поворачивается к солнцу.",
        rating: 4,
        image: "🌻",
        featured: true
    },
    {
        id: 6,
        name: "Кактус",
        latinName: "Cactaceae",
        family: "Кактусовые",
        color: "Зеленый",
        bloomingSeason: "Весна",
        careLevel: "Очень легкий",
        watering: "Редкий",
        light: "Солнечно",
        description: "Сукулентное растение, идеально для забывчивых садоводов.",
        rating: 5,
        image: "🌵",
        featured: false
    },
    {
        id: 7,
        name: "Лилии",
        latinName: "Lilium",
        family: "Лилейные",
        color: "Белый",
        bloomingSeason: "Лето",
        careLevel: "Средний",
        watering: "Умеренный",
        light: "Полутень",
        description: "Элегантные цветы с сильным ароматом. Токсичны для кошек.",
        rating: 4,
        image: "⚜️",
        featured: false
    },
    {
        id: 8,
        name: "Пион",
        latinName: "Paeonia",
        family: "Пионовые",
        color: "Розовый",
        bloomingSeason: "Весна-Лето",
        careLevel: "Средний",
        watering: "Регулярный",
        light: "Солнечно",
        description: "Пышные цветы, символизирующие богатство и процветание.",
        rating: 5,
        image: "🌺",
        featured: false
    }
];

// Статистика
function calculateStats() {
    const total = flowers.length;
    const easyCare = flowers.filter(f => f.careLevel === "Легкий" || f.careLevel === "Очень легкий").length;
    const popular = flowers.filter(f => f.rating >= 4).length;
    
    // Собираем все цвета
    const colors = [...new Set(flowers.map(f => f.color))];
    
    return {
        total,
        easyCare,
        popular,
        colors: colors.length
    };
}

// Функция для рендеринга рейтинга
function renderRating(rating) {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
}

// Функция для рендеринга карточки цветка
function renderFlowerCard(flower) {
    return `
        <div class="flower-card" data-id="${flower.id}">
            <div class="flower-image">${flower.image}</div>
            <div class="flower-content">
                <div class="flower-header">
                    <h3 class="flower-name">${flower.name}</h3>
                    ${flower.featured ? '<span class="featured-badge">Рекомендуем</span>' : ''}
                </div>
                <p class="flower-latin"><i>${flower.latinName}</i></p>
                
                <div class="flower-details">
                    <div class="detail-item">
                        <span class="detail-label">Семейство:</span>
                        <span class="detail-value">${flower.family}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Цвет:</span>
                        <span class="detail-value color-indicator" style="--flower-color: ${getColorHex(flower.color)}"></span>
                        ${flower.color}
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Цветение:</span>
                        <span class="detail-value">${flower.bloomingSeason}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Уход:</span>
                        <span class="care-level ${flower.careLevel.replace(' ', '-').toLowerCase()}">
                            ${flower.careLevel}
                        </span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Освещение:</span>
                        <span class="detail-value">${flower.light}</span>
                    </div>
                </div>
                
                <p class="flower-description">${flower.description}</p>
                
                <div class="flower-footer">
                    <div class="flower-rating">
                        ${renderRating(flower.rating)}
                    </div>
                    <div class="flower-actions">
                        <button class="btn-small like-btn" data-id="${flower.id}">
                            <i class="far fa-heart"></i> Нравится
                        </button>
                        <button class="btn-small info-btn" data-id="${flower.id}">
                            <i class="fas fa-info-circle"></i> Подробнее
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Функция для получения цвета
function getColorHex(colorName) {
    const colorMap = {
        'Красный': '#ff4757',
        'Разноцветный': 'linear-gradient(45deg, #ff4757, #2ed573, #1e90ff)',
        'Фиолетовый': '#a55eea',
        'Желтый': '#ffd32a',
        'Зеленый': '#2ed573',
        'Белый': '#f1f2f6',
        'Розовый': '#ff9ff3'
    };
    return colorMap[color] || '#dfe4ea';
}

// Основной рендеринг приложения
document.querySelector('#app').innerHTML = `
    <div class="catalog-container">
        <!-- Шапка -->
        <header class="catalog-header">
            <div class="header-content">
                <h1><i class="fas fa-seedling"></i> Каталог цветов</h1>
                <p class="subtitle">Энциклопедия растений для садоводов и любителей природы</p>
                <div class="search-bar">
                    <input type="text" id="searchInput" placeholder="Поиск цветов по названию или описанию...">
                    <button id="searchBtn"><i class="fas fa-search"></i></button>
                </div>
            </div>
        </header>

        <!-- Статистика -->
        <section class="stats-section">
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-icon">🌺</div>
                    <div class="stat-number">${calculateStats().total}</div>
                    <div class="stat-label">Видов цветов</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">👍</div>
                    <div class="stat-number">${calculateStats().easyCare}</div>
                    <div class="stat-label">Легкие в уходе</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">⭐</div>
                    <div class="stat-number">${calculateStats().popular}</div>
                    <div class="stat-label">Популярные виды</div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">🎨</div>
                    <div class="stat-number">${calculateStats().colors}</div>
                    <div class="stat-label">Разных цветов</div>
                </div>
            </div>
        </section>

        <!-- Основной контент -->
        <main class="main-content">
            <div class="content-wrapper">
                <!-- Фильтры и сортировка -->
                <section class="controls-section">
                    <div class="filters">
                        <div class="filter-group">
                            <h3><i class="fas fa-filter"></i> Фильтры</h3>
                            <div class="filter-buttons">
                                <button class="filter-btn active" data-filter="all">Все цветы</button>
                                <button class="filter-btn" data-filter="easy">Легкий уход</button>
                                <button class="filter-btn" data-filter="popular">Популярные</button>
                                <button class="filter-btn" data-filter="featured">Рекомендуемые</button>
                            </div>
                        </div>
                        
                        <div class="sort-group">
                            <h3><i class="fas fa-sort"></i> Сортировка</h3>
                            <select id="sortSelect" class="sort-select">
                                <option value="name">По названию (А-Я)</option>
                                <option value="rating">По рейтингу</option>
                                <option value="care">По сложности ухода</option>
                            </select>
                        </div>
                    </div>
                    
                    <button class="add-flower-btn" id="addFlowerBtn">
                        <i class="fas fa-plus"></i> Добавить цветок
                    </button>
                </section>

                <!-- Сетка цветов -->
                <section class="flowers-section">
                    <h2><i class="fas fa-spa"></i> Коллекция растений</h2>
                    <div class="flowers-grid" id="flowersGrid">
                        <!-- Цветы будут загружены здесь -->
                    </div>
                </section>

                <!-- Боковая панель -->
                <aside class="sidebar">
                    <!-- Уход за растениями -->
                    <div class="widget care-widget">
                        <h3><i class="fas fa-tint"></i> Советы по уходу</h3>
                        <div class="care-tips">
                            <div class="tip">
                                <div class="tip-icon">💧</div>
                                <div class="tip-content">
                                    <h4>Полив</h4>
                                    <p>Проверяйте влажность почвы перед поливом</p>
                                </div>
                            </div>
                            <div class="tip">
                                <div class="tip-icon">☀️</div>
                                <div class="tip-content">
                                    <h4>Освещение</h4>
                                    <p>Большинству цветов нужно 6-8 часов света в день</p>
                                </div>
                            </div>
                            <div class="tip">
                                <div class="tip-icon">🌡️</div>
                                <div class="tip-content">
                                    <h4>Температура</h4>
                                    <p>Идеальная температура: 18-24°C</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Сезонность -->
                    <div class="widget season-widget">
                        <h3><i class="fas fa-calendar-alt"></i> Сейчас в сезоне</h3>
                        <div class="season-flowers">
                            ${flowers.filter(f => f.bloomingSeason.includes('Весна') || f.bloomingSeason.includes('Круглый год'))
                                .slice(0, 3)
                                .map(f => `
                                    <div class="season-flower">
                                        <span class="season-emoji">${f.image}</span>
                                        <span class="season-name">${f.name}</span>
                                    </div>
                                `).join('')}
                        </div>
                    </div>

                    <!-- Интерактивная клумба -->
                    <div class="widget garden-widget">
                        <h3><i class="fas fa-tree"></i> Моя клумба</h3>
                        <div class="garden-preview">
                            <div class="garden-grid">
                                ${flowers.slice(0, 9).map(f => `
                                    <div class="garden-plot" data-id="${f.id}" title="${f.name}">
                                        ${f.image}
                                    </div>
                                `).join('')}
                            </div>
                            <p class="garden-hint">Нажмите на цветок для подробностей</p>
                        </div>
                    </div>
                </aside>
            </div>
        </main>

        <!-- Форма добавления цветка -->
        <div class="flower-form-overlay" id="formOverlay">
            <div class="flower-form-container">
                <div class="form-header">
                    <h2><i class="fas fa-seedling"></i> Добавить новый цветок</h2>
                    <button class="form-close" id="closeFormBtn">&times;</button>
                </div>
                <form id="addFlowerForm" class="flower-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label for="flowerName">Название цветка *</label>
                            <input type="text" id="flowerName" required>
                        </div>
                        <div class="form-group">
                            <label for="flowerLatin">Латинское название</label>
                            <input type="text" id="flowerLatin">
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="flowerFamily">Семейство</label>
                            <select id="flowerFamily">
                                <option value="Розовые">Розовые</option>
                                <option value="Лилейные">Лилейные</option>
                                <option value="Орхидные">Орхидные</option>
                                <option value="Астровые">Астровые</option>
                                <option value="Кактусовые">Кактусовые</option>
                                <option value="Пионовые">Пионовые</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="flowerColor">Цвет</label>
                            <select id="flowerColor">
                                <option value="Красный">Красный</option>
                                <option value="Желтый">Желтый</option>
                                <option value="Фиолетовый">Фиолетовый</option>
                                <option value="Белый">Белый</option>
                                <option value="Розовый">Розовый</option>
                                <option value="Разноцветный">Разноцветный</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="flowerSeason">Сезон цветения</label>
                            <select id="flowerSeason">
                                <option value="Весна">Весна</option>
                                <option value="Лето">Лето</option>
                                <option value="Осень">Осень</option>
                                <option value="Зима">Зима</option>
                                <option value="Круглый год">Круглый год</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="flowerCare">Уровень ухода</label>
                            <select id="flowerCare">
                                <option value="Очень легкий">Очень легкий</option>
                                <option value="Легкий">Легкий</option>
                                <option value="Средний">Средний</option>
                                <option value="Сложный">Сложный</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label for="flowerWatering">Полив</label>
                            <select id="flowerWatering">
                                <option value="Редкий">Редкий</option>
                                <option value="Умеренный">Умеренный</option>
                                <option value="Регулярный">Регулярный</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="flowerLight">Освещение</label>
                            <select id="flowerLight">
                                <option value="Солнечно">Солнечно</option>
                                <option value="Полутень">Полутень</option>
                                <option value="Рассеянный">Рассеянный</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="flowerDescription">Описание</label>
                        <textarea id="flowerDescription" rows="3" placeholder="Опишите особенности цветка..."></textarea>
                    </div>

                    <div class="form-group">
                        <label for="flowerRating">Рейтинг (1-5)</label>
                        <div class="rating-input">
                            ${[1,2,3,4,5].map(i => `
                                <span class="rating-star" data-value="${i}">☆</span>
                            `).join('')}
                            <input type="hidden" id="flowerRating" value="3">
                        </div>
                    </div>

                    <div class="form-actions">
                        <button type="button" class="btn btn-secondary" id="cancelFormBtn">Отмена</button>
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-plus"></i> Добавить в каталог
                        </button>
                    </div>
                </form>
            </div>
        </div>

        <!-- Футер -->
        <footer class="catalog-footer">
            <div class="footer-content">
                <div class="footer-section">
                    <h3><i class="fas fa-leaf"></i> Каталог цветов</h3>
                    <p>Ваш гид в мире растений и садоводства</p>
                </div>
                <div class="footer-section">
                    <h4>Контакты</h4>
                    <p>📧 info@flower-catalog.ru</p>
                    <p>📱 +7 (999) 123-45-67</p>
                </div>
                <div class="footer-section">
                    <h4>Полезные ссылки</h4>
                    <a href="#" class="footer-link">Определитель растений</a>
                    <a href="#" class="footer-link">Календарь садовода</a>
                    <a href="#" class="footer-link">Форум цветоводов</a>
                </div>
            </div>
            <div class="footer-bottom">
                <p>© 2024 Каталог цветов. Все права защищены. | Создано с помощью Vite</p>
                <div class="social-links">
                    <a href="#" class="social-link"><i class="fab fa-instagram"></i></a>
                    <a href="#" class="social-link"><i class="fab fa-pinterest"></i></a>
                    <a href="#" class="social-link"><i class="fab fa-youtube"></i></a>
                </div>
            </div>
        </footer>
    </div>
`;

// Инициализация приложения
function initApp() {
    const flowersGrid = document.getElementById('flowersGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const sortSelect = document.getElementById('sortSelect');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const addFlowerBtn = document.getElementById('addFlowerBtn');
    const formOverlay = document.getElementById('formOverlay');
    const closeFormBtn = document.getElementById('closeFormBtn');
    const cancelFormBtn = document.getElementById('cancelFormBtn');
    const addFlowerForm = document.getElementById('addFlowerForm');
    const ratingStars = document.querySelectorAll('.rating-star');

    let filteredFlowers = [...flowers];
    let currentFilter = 'all';

    // Рендерим цветы
    function renderFlowers() {
        flowersGrid.innerHTML = filteredFlowers.map(renderFlowerCard).join('');
        attachFlowerEvents();
        updateGarden();
    }

    // Фильтрация
    function filterFlowers(filter) {
        currentFilter = filter;
        
        switch(filter) {
            case 'easy':
                filteredFlowers = flowers.filter(f => 
                    f.careLevel === "Легкий" || f.careLevel === "Очень легкий"
                );
                break;
            case 'popular':
                filteredFlowers = flowers.filter(f => f.rating >= 4);
                break;
            case 'featured':
                filteredFlowers = flowers.filter(f => f.featured);
                break;
            default:
                filteredFlowers = [...flowers];
        }
        
        sortFlowers();
    }

    // Сортировка
    function sortFlowers() {
        const sortBy = sortSelect.value;
        
        filteredFlowers.sort((a, b) => {
            switch(sortBy) {
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'rating':
                    return b.rating - a.rating;
                case 'care':
                    const careOrder = { 'Очень легкий': 0, 'Легкий': 1, 'Средний': 2, 'Сложный': 3 };
                    return careOrder[a.careLevel] - careOrder[b.careLevel];
                default:
                    return 0;
            }
        });
        
        renderFlowers();
    }

    // Поиск
    function searchFlowers(query) {
        if (!query.trim()) {
            filterFlowers(currentFilter);
            return;
        }
        
        const searchTerm = query.toLowerCase();
        filteredFlowers = flowers.filter(flower => 
            flower.name.toLowerCase().includes(searchTerm) ||
            flower.latinName.toLowerCase().includes(searchTerm) ||
            flower.description.toLowerCase().includes(searchTerm) ||
            flower.family.toLowerCase().includes(searchTerm)
        );
        
        renderFlowers();
    }

    // Прикрепляем события
    function attachFlowerEvents() {
        // Кнопки "Нравится"
        document.querySelectorAll('.like-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const flowerId = parseInt(e.target.closest('.like-btn').dataset.id);
                const flower = flowers.find(f => f.id === flowerId);
                if (flower) {
                    const icon = e.target.querySelector('i') || e.target;
                    if (icon.classList.contains('far')) {
                        icon.classList.remove('far');
                        icon.classList.add('fas');
                        e.target.innerHTML = '<i class="fas fa-heart"></i> Понравилось';
                        alert(`Вы добавили ${flower.name} в избранное!`);
                    } else {
                        icon.classList.remove('fas');
                        icon.classList.add('far');
                        e.target.innerHTML = '<i class="far fa-heart"></i> Нравится';
                    }
                }
            });
        });

        // Кнопки "Подробнее"
        document.querySelectorAll('.info-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const flowerId = parseInt(e.target.closest('.info-btn').dataset.id);
                const flower = flowers.find(f => f.id === flowerId);
                if (flower) {
                    showFlowerDetails(flower);
                }
            });
        });

        // Клики на клумбу
        document.querySelectorAll('.garden-plot').forEach(plot => {
            plot.addEventListener('click', (e) => {
                const flowerId = parseInt(e.target.closest('.garden-plot').dataset.id);
                const flower = flowers.find(f => f.id === flowerId);
                if (flower) {
                    showFlowerDetails(flower);
                }
            });
        });
    }

    // Показать детали цветка
    function showFlowerDetails(flower) {
        const detailsHTML = `
            <div class="flower-details-modal">
                <div class="modal-header">
                    <h2>${flower.image} ${flower.name}</h2>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-content">
                    <div class="detail-row">
                        <strong>Латинское название:</strong> <i>${flower.latinName}</i>
                    </div>
                    <div class="detail-row">
                        <strong>Семейство:</strong> ${flower.family}
                    </div>
                    <div class="detail-row">
                        <strong>Цвет:</strong> ${flower.color}
                    </div>
                    <div class="detail-row">
                        <strong>Период цветения:</strong> ${flower.bloomingSeason}
                    </div>
                    <div class="detail-row">
                        <strong>Уровень ухода:</strong> ${flower.careLevel}
                    </div>
                    <div class="detail-row">
                        <strong>Полив:</strong> ${flower.watering}
                    </div>
                    <div class="detail-row">
                        <strong>Освещение:</strong> ${flower.light}
                    </div>
                    <div class="detail-row">
                        <strong>Описание:</strong> ${flower.description}
                    </div>
                    <div class="detail-row">
                        <strong>Рейтинг:</strong> ${renderRating(flower.rating)}
                    </div>
                </div>
            </div>
        `;
        
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = detailsHTML;
        document.body.appendChild(modal);
        
        modal.querySelector('.close-modal').addEventListener('click', () => {
            document.body.removeChild(modal);
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                document.body.removeChild(modal);
            }
        });
    }

    // Обновить клумбу
    function updateGarden() {
        const gardenGrid = document.querySelector('.garden-grid');
        if (gardenGrid) {
            gardenGrid.innerHTML = filteredFlowers.slice(0, 9)
                .map(f => `
                    <div class="garden-plot" data-id="${f.id}" title="${f.name}">
                        ${f.image}
                    </div>
                `).join('');
        }
    }

    // Рейтинг в форме
    ratingStars.forEach(star => {
        star.addEventListener('click', () => {
            const value = parseInt(star.dataset.value);
            document.getElementById('flowerRating').value = value;
            
            ratingStars.forEach((s, index) => {
                if (index < value) {
                    s.textContent = '★';
                    s.style.color = '#ffd32a';
                } else {
                    s.textContent = '☆';
                    s.style.color = '#dfe4ea';
                }
            });
        });
    });

    // Инициализация событий
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterFlowers(btn.dataset.filter);
        });
    });

    sortSelect.addEventListener('change', () => {
        sortFlowers();
    });

    searchBtn.addEventListener('click', () => {
        searchFlowers(searchInput.value);
    });

    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            searchFlowers(searchInput.value);
        }
    });

    // Форма добавления
    addFlowerBtn.addEventListener('click', () => {
        formOverlay.style.display = 'flex';
    });

    closeFormBtn.addEventListener('click', () => {
        formOverlay.style.display = 'none';
    });

    cancelFormBtn.addEventListener('click', () => {
        formOverlay.style.display = 'none';
        addFlowerForm.reset();
    });

    formOverlay.addEventListener('click', (e) => {
        if (e.target === formOverlay) {
            formOverlay.style.display = 'none';
            addFlowerForm.reset();
        }
    });

    // Добавление нового цветка
    addFlowerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const newFlower = {
            id: flowers.length + 1,
            name: document.getElementById('flowerName').value,
            latinName: document.getElementById('flowerLatin').value || 'Не указано',
            family: document.getElementById('flowerFamily').value,
            color: document.getElementById('flowerColor').value,
            bloomingSeason: document.getElementById('flowerSeason').value,
            careLevel: document.getElementById('flowerCare').value,
            watering: document.getElementById('flowerWatering').value,
            light: document.getElementById('flowerLight').value,
            description: document.getElementById('flowerDescription').value,
            rating: parseInt(document.getElementById('flowerRating').value),
            image: getFlowerEmoji(document.getElementById('flowerColor').value),
            featured: Math.random() > 0.7
        };
        
        flowers.push(newFlower);
        filterFlowers(currentFilter);
        renderFlowers();
        
        formOverlay.style.display = 'none';
        addFlowerForm.reset();
        
        // Сброс рейтинга
        ratingStars.forEach(star => {
            star.textContent = '☆';
            star.style.color = '#dfe4ea';
        });
        document.getElementById('flowerRating').value = 3;
        
        alert(`Цветок "${newFlower.name}" добавлен в каталог!`);
        
        // Обновление статистики
        updateStats();
    });

    // Получить эмодзи для цветка
    function getFlowerEmoji(color) {
        const emojiMap = {
            'Красный': '🌹',
            'Желтый': '🌻',
            'Фиолетовый': '🌸',
            'Белый': '⚜️',
            'Розовый': '🌺',
            'Разноцветный': '💐',
            'Зеленый': '🌿'
        };
        return emojiMap[color] || '🌼';
    }

    // Обновление статистики
    function updateStats() {
        const stats = calculateStats();
        document.querySelectorAll('.stat-number')[0].textContent = stats.total;
        document.querySelectorAll('.stat-number')[1].textContent = stats.easyCare;
        document.querySelectorAll('.stat-number')[2].textContent = stats.popular;
        document.querySelectorAll('.stat-number')[3].textContent = stats.colors;
    }

    // Инициализация
    filterFlowers('all');
    sortFlowers();
}

// Запуск приложения
document.addEventListener('DOMContentLoaded', initApp);