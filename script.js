document.addEventListener('DOMContentLoaded', () => {
    const goldBalance = document.getElementById('gold-balance');
    const searchTreasureBtn = document.getElementById('search-treasure-btn');
    const luckyTreasureTimer = document.getElementById('lucky-treasure-timer');
    const cuttingTreasureTimer = document.getElementById('cutting-treasure-timer');

    let currentGold = parseInt(goldBalance.textContent);
    let luckyTimerSeconds = 59;
    let cuttingTimerSeconds = 59;

    // Функция для обновления таймеров
    function updateTimers() {
        if (luckyTimerSeconds > 0) {
            luckyTimerSeconds--;
            luckyTreasureTimer.textContent = `через 0:${luckyTimerSeconds < 10 ? '0' : ''}${luckyTimerSeconds}`;
        } else {
            luckyTreasureTimer.textContent = 'Готов!';
            // Здесь можно добавить логику для нового клада
        }

        if (cuttingTimerSeconds > 0) {
            cuttingTimerSeconds--;
            cuttingTreasureTimer.textContent = `через 0:${cuttingTimerSeconds < 10 ? '0' : ''}${cuttingTimerSeconds}`;
        } else {
            cuttingTreasureTimer.textContent = 'Готов!';
            // Здесь можно добавить логику для нового клада
        }
    }

    // Обработчик клика по кнопке "Искать Клад"
    searchTreasureBtn.addEventListener('click', () => {
        // Пока просто увеличиваем золото
        currentGold += 10; // Добавляем 10 золота за каждый клик
        goldBalance.textContent = currentGold;

        // В будущем здесь будет отправляться запрос на сервер (Supabase)
        console.log('Клад найден! Баланс:', currentGold);
    });

    // Обновляем таймеры каждую секунду
    setInterval(updateTimers, 1000);

    // Initial update
    updateTimers();
});
