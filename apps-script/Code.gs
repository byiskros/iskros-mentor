/**
 * Заявки с сайта iskros.com/mentor → Google Таблица + Telegram.
 *
 * Настройка (один раз):
 * 1. Расширения → Apps Script, вставить этот код целиком, сохранить.
 * 2. Настройки проекта (шестеренка) → Свойства скрипта → добавить TG_TOKEN = токен бота от @BotFather.
 * 3. Написать своему боту в Telegram любое сообщение (например, /start).
 * 4. Вверху выбрать функцию findChatId → Выполнить → разрешить доступ.
 *    Скрипт сам найдет ваш чат и сохранит TG_CHAT, в Telegram придет «Бот подключен».
 * 5. Развертывание → Новое развертывание → Тип: Веб-приложение,
 *    «Запуск от имени»: Я, «Доступ»: Все → Развернуть. Скопировать URL веб-приложения.
 */

const props = PropertiesService.getScriptProperties();

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.website) return json_({ ok: true }); // скрытое поле: заполняют только спам-боты

  const sheet = SpreadsheetApp.getActive().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Дата', 'Имя', 'Контакт', 'Ситуация', 'Кнопка', 'Страница', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'Откуда пришел']);
  }
  sheet.appendRow([new Date(), p.name || '', p.contact || '', p.message || '', p.source || '', p.page || '',
    p.utm_source || '', p.utm_medium || '', p.utm_campaign || '', p.utm_content || '', p.referrer || '']);

  const text = [
    '🔥 Новая заявка на разбор',
    '',
    'Имя: ' + (p.name || '–'),
    'Контакт: ' + (p.contact || '–'),
    'Ситуация: ' + (p.message || '–'),
    'Кнопка: ' + (p.source || '–'),
    'Источник: ' + ([p.utm_source, p.utm_campaign].filter(String).join(' / ') || '–'),
  ].join('\n');
  sendTelegram_(text);

  return json_({ ok: true });
}

function findChatId() {
  const token = props.getProperty('TG_TOKEN');
  const res = JSON.parse(UrlFetchApp.fetch('https://api.telegram.org/bot' + token + '/getUpdates').getContentText());
  const last = (res.result || []).pop();
  if (!last) throw new Error('Сначала напишите боту любое сообщение в Telegram и запустите снова');
  const chatId = String((last.message || last.edited_message).chat.id);
  props.setProperty('TG_CHAT', chatId);
  sendTelegram_('✅ Бот подключен: заявки с сайта будут приходить сюда');
  Logger.log('TG_CHAT = ' + chatId);
}

function sendTelegram_(text) {
  UrlFetchApp.fetch('https://api.telegram.org/bot' + props.getProperty('TG_TOKEN') + '/sendMessage', {
    method: 'post',
    payload: { chat_id: props.getProperty('TG_CHAT'), text: text },
    muteHttpExceptions: true,
  });
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
