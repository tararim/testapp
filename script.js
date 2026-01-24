// 1. Конфигурация
const SUPABASE_URL = 'https://jqbvfmakpwviovipzgjt.supabase.co';
const SUPABASE_KEY = 'sb_publishable_QH6ou_IEUK_oLWbFtnVvFw_WeMnChqQ';
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// 2. Инициализация Telegram
const tg = window.Telegram.WebApp;
tg.expand();

// 3. Основная логика
async function loadPlayerData() {
    // Включаем тестового юзера, если открыто не в Telegram
    const user = tg.initDataUnsafe.user || { id: 777, username: 'Test_Pirate' };

    console.log("Загрузка данных для:", user.username);

    // Запрос к базе
    let { data: profile, error } = await supabaseClient
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

    // Если игрока нет — создаем
    if (!profile) {
        console.log("Регистрация нового пирата...");
        const { data: newProfile, error: insErr } = await supabaseClient
            .from('profiles')
            .insert([{ 
                id: user.id, 
                username: user.username || 'Brave Pirate', 
                gold: 100 
            }])
            .select()
            .single();
        profile = newProfile;
    }

    // 4. ОТОБРАЖЕНИЕ (обновляем все элементы из HTML)
    if (profile) {
        // Системный блок
        if(document.getElementById('player-name')) document.getElementById('player-name').innerText = profile.username;
        if(document.getElementById('gold-count')) document.getElementById('gold-count').innerText = profile.gold;
        
        // Красивый игровой баланс
        if(document.getElementById('gold-balance')) document.getElementById('gold-balance').innerText = profile.gold;
        if(document.getElementById('diamond-balance')) document.getElementById('diamond-balance').innerText = profile.diamonds || 0;
    }
}

// Запуск
tg.ready();
loadPlayerData();

// Проверка связи
async function testConnection() {
    const { data, error } = await supabaseClient.from('profiles').select('*').limit(1);
    if (error) console.error("Ошибка подключения:", error.message);
    else console.log("Связь с Supabase ОК!");
}
testConnection();