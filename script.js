// 1. Настройка подключения (Вставь свой URL!)
const SUPABASE_URL = 'https://jqbvfmakpwviovipzgjt.supabase.co';
const SUPABASE_KEY = 'sb_publishable_QH6ou_IEUK_oLWbFtnVvFw_WeMnChqQ';
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// 2. Инициализация Telegram Web App
const tg = window.Telegram.WebApp;
tg.expand(); // Разворачиваем приложение на весь экран

// 3. Главная функция загрузки данных пирата
async function loadPlayerData() {
    const user = tg.initDataUnsafe.user;

    if (!user) {
        console.error("Пользователь не найден! Запусти через Telegram.");
        document.body.innerHTML = "<h1>Пожалуйста, запустите игру через бота!</h1>";
        return;
    }

    // Пробуем найти пирата в базе по его Telegram ID
    let { data: profile, error } = await supabaseClient
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

    // Если такого пирата еще нет — регистрируем новичка
    if (!profile) {
        console.log("Новый пират на борту! Регистрируем...");
        const { data: newProfile, error: insertError } = await supabaseClient
            .from('profiles')
            .insert([
                { 
                    id: user.id, 
                    username: user.username || 'Brave Pirate', 
                    gold: 100, // Стартовый капитал
                    level: 1 
                }
            ])
            .select()
            .single();
        
        profile = newProfile;
    }

    // 4. Отображаем данные на экране
    // Убедись, что в HTML есть элементы с этими id!
    if (profile) {
        document.getElementById('player-name').innerText = profile.username;
        document.getElementById('gold-count').innerText = profile.gold;
        document.getElementById('player-level').innerText = `Уровень: ${profile.level}`;
    }
}

// Запускаем всё при загрузке страницы
tg.ready();
loadPlayerData();





// Тестовая проверка связи
async function testConnection() {
    const { data, error } = await supabaseClient.from('profiles').select('count');
    if (error) {
        console.error("Ошибка подключения к Supabase:", error.message);
    } else {
        console.log("Связь с базой установлена! Найдено записей:", data);
    }
}
testConnection();