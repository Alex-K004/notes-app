import express from 'express';
import cors from 'cors';

const app = express();
const port = 7070;

// Настройка CORS для всех запросов
app.use(cors({
  origin: 'http://localhost:5173', // Разрешаем запросы с фронтенда
  methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type']
}));

app.use(express.json());

// Хранилище заметок
let notes = [
  { id: 1, content: 'Первая заметка' },
  { id: 2, content: 'Вторая заметка' },
  { id: 3, content: 'Третья заметка' },
];

// Логирование всех запросов
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// GET все заметки
app.get('/notes', (req, res) => {
  console.log('📥 GET /notes - запрос получен');
  console.log('Отправляем заметки:', notes);
  res.json(notes);
});

// POST новая заметка
app.post('/notes', (req, res) => {
  console.log('📤 POST /notes - запрос получен');
  console.log('Тело запроса:', req.body);
  
  const { content } = req.body;
  
  if (!content) {
    console.log('❌ Ошибка: нет контента');
    return res.status(400).json({ error: 'Content is required' });
  }

  // Генерируем новый ID
  const newId = notes.length > 0 ? Math.max(...notes.map(n => n.id)) + 1 : 1;
  
  const newNote = {
    id: newId,
    content: content,
  };

  notes.push(newNote);
  console.log('✅ Заметка добавлена:', newNote);
  console.log('Все заметки теперь:', notes);
  
  res.status(201).json(newNote);
});

// DELETE заметку
app.delete('/notes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  console.log(`🗑️ DELETE /notes/${id} - запрос получен`);
  
  const initialLength = notes.length;
  notes = notes.filter(note => note.id !== id);
  
  if (notes.length === initialLength) {
    console.log('❌ Заметка не найдена');
    return res.status(404).json({ error: 'Note not found' });
  }
  
  console.log('✅ Заметка удалена');
  console.log('Оставшиеся заметки:', notes);
  
  res.status(204).send();
});

// УБИРАЕМ проблемную строку app.options('*', cors())
// Вместо этого используем правильную настройку CORS

// Проверка работы сервера
app.get('/', (req, res) => {
  res.json({ 
    status: 'running',
    message: 'Notes API сервер работает',
    endpoints: {
      getAll: 'GET /notes',
      create: 'POST /notes',
      delete: 'DELETE /notes/:id'
    },
    notes: notes
  });
});

// Запуск сервера
app.listen(port, () => {
  console.log(`\n🚀 Сервер успешно запущен!`);
  console.log(`📡 Порт: ${port}`);
  console.log(`📍 URL: http://localhost:${port}`);
  console.log(`\n📝 Тестовые заметки:`);
  console.log(notes);
  console.log(`\n📌 Доступные эндпоинты:`);
  console.log(`   GET    http://localhost:${port}/notes    - получить все заметки`);
  console.log(`   POST   http://localhost:${port}/notes    - создать заметку`);
  console.log(`   DELETE http://localhost:${port}/notes/1  - удалить заметку с id=1`);
  console.log(`   GET    http://localhost:${port}          - информация о сервере\n`);
});