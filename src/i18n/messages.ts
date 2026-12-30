export type LanguagePreference = 'system' | 'en' | 'ru'
export type Language = 'en' | 'ru'

const russian: Record<string, string> = {
  'Keyboard Shortcuts': 'Горячие клавиши',
  'Register the application shortcuts in your desktop environment':
    'Настройте горячие клавиши приложения в рабочем окружении',
  'Open Clipboard History': 'Открыть историю буфера обмена',
  'Alternative shortcut': 'Альтернативная комбинация',
  'Open Emoji Picker': 'Открыть панель эмодзи',
  'Shortcuts are only registered when you explicitly request it. If you removed a shortcut from your system settings and it was re-added, use this button to re-register only the ones you want.':
    'Горячие клавиши регистрируются только по вашему запросу. Если удалённая из системных настроек комбинация появилась снова, используйте эту кнопку для повторной регистрации нужных комбинаций.',
  'Shortcuts registered successfully!': 'Горячие клавиши успешно зарегистрированы!',
  'Registration failed': 'Не удалось зарегистрировать',
  'Registering...': 'Регистрация…',
  'Register Shortkeys in System': 'Зарегистрировать горячие клавиши в системе',
  Saved: 'Сохранено',
  'Error saving': 'Ошибка сохранения',
  'Saving...': 'Сохранение…',
  'Loading preferences...': 'Загрузка настроек…',
  Personalization: 'Персонализация',
  'Customize the look and feel of your clipboard history':
    'Настройте внешний вид истории буфера обмена',
  Appearance: 'Внешний вид',
  Language: 'Язык',
  'Choose the interface language': 'Выберите язык интерфейса',
  System: 'Системный',
  'System theme': 'Системная',
  English: 'English',
  Russian: 'Русский',
  light: 'Светлая',
  dark: 'Тёмная',
  'Dynamic Tray Icon': 'Динамический значок в трее',
  'Adapt tray icon color to system theme.': 'Цвет значка соответствует системной теме.',
  'Auto-delete History': 'Автоочистка истории',
  'Automatically clear old clipboard items (except pinned)':
    'Автоматически удалять старые записи, кроме закреплённых',
  'Time value': 'Интервал',
  '0 (Disabled)': '0 (отключено)',
  'Time unit': 'Единица времени',
  minutes: 'минуты',
  hours: 'часы',
  days: 'дни',
  weeks: 'недели',
  'Auto-delete is currently disabled.': 'Автоочистка отключена.',
  'Clipboard history items will be deleted after': 'Записи истории будут удаляться через',
  '. Pinned items are never deleted.': '. Закреплённые записи не удаляются.',
  'Window Transparency': 'Прозрачность окна',
  'Control the backdrop opacity intensity': 'Настройте непрозрачность фона',
  'Transparency and rounded window corners have been automatically disabled to prevent rendering artefacts.':
    'Прозрачность и скругление углов отключены во избежание артефактов отрисовки.',
  'Transparency is not supported on NVIDIA GPUs running via AppImage.':
    'Прозрачность не поддерживается на видеокартах NVIDIA при запуске через AppImage.',
  'Transparency is not supported on NVIDIA GPUs due to rendering issues.':
    'Прозрачность не поддерживается на видеокартах NVIDIA из-за проблем с отрисовкой.',
  'Transparency is not supported when running as an AppImage.':
    'Прозрачность не поддерживается при запуске через AppImage.',
  'Dark Mode Opacity': 'Непрозрачность тёмной темы',
  'Light Mode Opacity': 'Непрозрачность светлой темы',
  'UI Scale': 'Масштаб интерфейса',
  'Adjust the clipboard window size for your display':
    'Настройте размер окна буфера обмена под ваш экран',
  'Clipboard Window Scale': 'Масштаб окна буфера обмена',
  'This setting only affects the clipboard popup, not this settings window':
    'Настройка влияет только на всплывающее окно, а не на это окно настроек',
  'History Settings': 'Настройки истории',
  'Configure clipboard history behavior': 'Настройте поведение истории буфера обмена',
  'Maximum History Size': 'Максимальный размер истории',
  'Number of clipboard items to keep (': 'Количество сохраняемых записей (',
  'Custom Kaomoji': 'Свои каомодзи',
  'Add your own personal kaomojis to the collection': 'Добавьте собственные каомодзи в коллекцию',
  Add: 'Добавить',
  Delete: 'Удалить',
  'No custom kaomojis yet': 'Пока нет своих каомодзи',
  'Reset to defaults': 'Сбросить настройки',
  Done: 'Готово',
  'Search history...': 'Поиск по истории…',
  'No items found': 'Ничего не найдено',
  'No clipboard history yet': 'История буфера пока пуста',
  'Clipboard history': 'История буфера обмена',
  Pinned: 'Закреплённые',
  Recent: 'Недавние',
  'Recently used': 'Недавно использованные',
  'Search emojis...': 'Поиск эмодзи…',
  'Search emojis': 'Поиск эмодзи',
  'Recently used emojis': 'Недавние эмодзи',
  'Click to paste emoji': 'Нажмите, чтобы вставить эмодзи',
  'No emojis found': 'Эмодзи не найдены',
  'Emoji grid': 'Список эмодзи',
  'Copy something to see it appear here. Press':
    'Скопируйте что-нибудь, и оно появится здесь. Нажмите',
  'to open anytime.': 'для открытия в любой момент.',
  'Smart Actions': 'Умные действия',
  'Automatically detect links, colors, and emails.':
    'Распознавать ссылки, цвета и адреса электронной почты.',
  'UI Polish': 'Улучшения интерфейса',
  'Enable animations and compact mode support.': 'Включить анимации и компактный режим.',
  Features: 'Возможности',
  'Customize the functionality of the application': 'Настройте функции приложения',
  Failed: 'Ошибка',
  'No GIFs found. Try a different search!': 'GIF не найдены. Попробуйте другой запрос!',
  'GIF grid': 'Список GIF',
  'Search Tenor GIFs...': 'Поиск GIF в Tenor…',
  'Search Tenor GIFs': 'Поиск GIF в Tenor',
  'Show trending': 'Показать популярные',
  'Trending GIFs': 'Популярные GIF',
  'Powered by Tenor': 'На базе Tenor',
  'Pasting GIF...': 'Вставка GIF…',
  'Results for': 'Результаты для',
  Clipboard: 'Буфер обмена',
  'Detail View': 'Подробный вид',
  'Compact View': 'Компактный вид',
  'Clear all': 'Очистить всё',
  'Clear All': 'Очистить всё',
  'Image (': 'Изображение (',
  'Clipboard image': 'Изображение из буфера обмена',
  'Just now': 'Только что',
  'Color:': 'Цвет:',
  Unpin: 'Открепить',
  Pin: 'Закрепить',
  'Open Link': 'Открыть ссылку',
  'Compose Email': 'Написать письмо',
  'Search kaomoji...': 'Поиск каомодзи…',
  'Click to paste kaomoji': 'Нажмите, чтобы вставить каомодзи',
  'Kaomoji grid': 'Список каомодзи',
  'No kaomojis found': 'Каомодзи не найдены',
  'Welcome to Clipboard History': 'Добро пожаловать в историю буфера',
  'A Windows 11-style clipboard manager for Linux.':
    'Менеджер буфера обмена в стиле Windows 11 для Linux.',
  "Let's set up a few things to get you started.": 'Настроим приложение перед началом работы.',
  'Get Started': 'Начать',
  'Input Permissions': 'Разрешения на ввод',
  'Required to simulate Ctrl+V for pasting.': 'Нужны для эмуляции Ctrl+V при вставке.',
  'Fixing...': 'Исправление…',
  'Fix Now': 'Исправить',
  Continue: 'Продолжить',
  Skip: 'Пропустить',
  'Keyboard Shortcut': 'Горячая клавиша',
  'Set up': 'Настройте',
  'to open clipboard.': 'для открытия буфера обмена.',
  'Detected:': 'Обнаружено:',
  'Shortcut conflicts detected:': 'Конфликтов горячих клавиш:',
  'Super+V is already used by': 'Super+V уже используется',
  for: 'для действия',
  'Resolving...': 'Устранение…',
  'Auto-Fix Conflicts': 'Устранить конфликты автоматически',
  'This will comment out conflicting lines in your config. A backup will be created.':
    'Конфликтующие строки конфигурации будут закомментированы. Будет создана резервная копия.',
  'Manual resolution required. See instructions below.':
    'Требуется ручная настройка. См. инструкции ниже.',
  'Conflicts resolved! Super+V is now available.': 'Конфликты устранены! Super+V теперь доступно.',
  'Failed to resolve conflicts': 'Не удалось устранить конфликты',
  'Shortcut registered successfully!': 'Горячая клавиша успешно зарегистрирована!',
  'Manual Setup Required:': 'Требуется ручная настройка:',
  'Copied!': 'Скопировано!',
  'Copy command path': 'Скопировать путь к команде',
  'Register Automatically': 'Зарегистрировать автоматически',
  'Show Manual Instructions': 'Показать инструкции',
  'Start on Login?': 'Запускать при входе?',
  'Start automatically when you log in?': 'Автоматически запускать приложение при входе в систему?',
  'Yes, enable': 'Да, включить',
  'No thanks': 'Нет, спасибо',
  "You're all set!": 'Всё готово!',
  'Press the shortcut anytime to open clipboard history.':
    'Нажмите горячую клавишу в любой момент, чтобы открыть историю буфера.',
  'Start Using': 'Начать работу',
  Step: 'Шаг',
  'Permissions OK! Paste simulation will work.':
    'Разрешения получены! Автоматическая вставка будет работать.',
  "You're in the 'input' group but /dev/uinput is not accessible. Try logging out and back in.":
    'Вы состоите в группе input, но /dev/uinput недоступен. Попробуйте выйти из системы и войти снова.',
  "Missing permissions. Click 'Fix Permissions' or run: sudo usermod -aG input $USER && logout":
    'Не хватает разрешений. Нажмите «Исправить» или выполните: sudo usermod -aG input $USER && logout',
  'Search symbols...': 'Поиск символов…',
  'Click to paste symbol': 'Нажмите, чтобы вставить символ',
  'No symbols found': 'Символы не найдены',
  'Symbol grid': 'Список символов',
  Symbols: 'Символы',
  Emoji: 'Эмодзи',
  Kaomoji: 'Каомодзи',
  All: 'Все',
  Custom: 'Свои',
  'Search...': 'Поиск…',
  'Clear search': 'Очистить поиск',
  'Toggle Regex search': 'Регулярные выражения',
  'Failed to finish setup. Please try again or check the logs for details.':
    'Не удалось завершить настройку. Попробуйте снова или проверьте журнал.',
  'Smileys & People': 'Лица и люди',
  'Animals & Nature': 'Животные и природа',
  'Food & Drink': 'Еда и напитки',
  Activities: 'Занятия',
  'Travel & Places': 'Путешествия и места',
  Objects: 'Предметы',
  Flags: 'Флаги',
  Other: 'Прочее',
  Happy: 'Радость',
  Sad: 'Грусть',
  Angry: 'Злость',
  Love: 'Любовь',
  Confused: 'Замешательство',
  Surprised: 'Удивление',
  Action: 'Действия',
  Greetings: 'Приветствия',
  Sleeping: 'Сон',
  Apology: 'Извинения',
  Magic: 'Магия',
  Dancing: 'Танцы',
  Food: 'Еда',
  Music: 'Музыка',
  Study: 'Учёба',
  Cats: 'Коты',
  Bears: 'Медведи',
  Dogs: 'Собаки',
  Rabbits: 'Кролики',
  Friends: 'Друзья',
  Skeptical: 'Скепсис',
  Cute: 'Милота',
  Shy: 'Стеснение',
  Sympathy: 'Сочувствие',
  'General Punctuation': 'Пунктуация',
  'Technical Symbols': 'Технические',
  'Currency Symbols': 'Валюты',
  'Latin Symbols': 'Латиница',
  'Letterlike Symbols': 'Буквоподобные',
  'Greek Symbols': 'Греческие',
  'Math Symbols': 'Математика',
  'Geometric Symbols': 'Геометрия',
  Dingbats: 'Орнаменты',
  Arrows: 'Стрелки',
  'Box Drawing': 'Рамки',
  'Block Elements': 'Блоки',
  'Miscellaneous Symbols': 'Разные символы',
  'Musical Symbols': 'Музыкальные',
}

export function resolveLanguage(
  preference: LanguagePreference | undefined,
  systemLanguage: string
): Language {
  if (preference === 'en' || preference === 'ru') return preference
  return /^ru(?:[-_]|$)/i.test(systemLanguage) ? 'ru' : 'en'
}

export function translate(language: Language, message: string): string {
  return language === 'ru' && Object.prototype.hasOwnProperty.call(russian, message)
    ? russian[message]
    : message
}

export function formatAge(language: Language, timestamp: string, now = Date.now()): string {
  const date = new Date(timestamp)
  const minutes = Math.floor((now - date.getTime()) / 60_000)
  if (minutes < 1) return translate(language, 'Just now')
  if (minutes < 60) return language === 'ru' ? `${minutes} мин назад` : `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return language === 'ru' ? `${hours} ч назад` : `${hours}h ago`
  return date.toLocaleDateString(language)
}

export function formatInterval(language: Language, number: number, unit: string): string {
  if (language === 'en') return `${number} ${unit}`
  const units: Record<string, [string, string, string]> = {
    minutes: ['минуту', 'минуты', 'минут'],
    hours: ['час', 'часа', 'часов'],
    days: ['день', 'дня', 'дней'],
    weeks: ['неделю', 'недели', 'недель'],
  }
  const forms = units[unit]
  if (!forms) return `${number} ${unit}`
  const form = new Intl.PluralRules('ru').select(number)
  return `${number} ${forms[form === 'one' ? 0 : form === 'few' ? 1 : 2]}`
}
