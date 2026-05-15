const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Загружаем базу данных
let slangDatabase = [];

try {
    const data = fs.readFileSync(path.join(__dirname, 'slang_database.json'), 'utf8');
    slangDatabase = JSON.parse(data);
    console.log(`✅ Загружено слов: ${slangDatabase.length}`);
} catch (err) {
    console.error('❌ Ошибка загрузки БД:', err.message);
}

// Раздаём статику
app.use('/styles', express.static(path.join(__dirname, 'styles')));

// Главная страница
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// API поиска
app.get('/api/search', (req, res) => {
    const query = req.query.q;
    console.log(`🔍 Поиск: "${query}"`);

    if (!query) {
        return res.json({ found: false, error: 'Нет запроса' });
    }

    const found = slangDatabase.find(item =>
        item.word.toLowerCase() === query.trim().toLowerCase()
    );

    if (found) {
        console.log(`✅ Найдено: ${found.word}`);
        res.json({ found: true, data: found });
    } else {
        console.log(`❌ Не найдено: ${query}`);
        res.json({ found: false, error: 'Слово не найдено' });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Сервер: http://localhost:${PORT}`);
});
