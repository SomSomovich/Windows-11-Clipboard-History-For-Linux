import type { Language } from './messages'

const generic = `1. Откройте настройки горячих клавиш рабочего окружения.
2. Добавьте новую пользовательскую комбинацию.
3. Команда: win11-clipboard-history
4. Комбинация: Super+V (или другая удобная).

Если Super+V занята, используйте Ctrl+Alt+V.`

const instructions: Record<string, string> = {
  Cinnamon: `1. Откройте Системные настройки → Клавиатура → Комбинации клавиш → Пользовательские комбинации.
2. Добавьте комбинацию клавиш.
3. Название: История буфера обмена.
4. Команда: win11-clipboard-history
5. Назначьте Super+V.`,
  GNOME: `1. Откройте Настройки → Клавиатура → Комбинации клавиш → Пользовательские комбинации.
2. Нажмите «+».
3. Название: История буфера обмена.
4. Команда: win11-clipboard-history
5. Назначьте Super+V.

В GNOME Super+V по умолчанию открывает центр уведомлений. Освободить её можно командой:
gsettings set org.gnome.shell.keybindings toggle-message-tray "['<Super><Shift>v']"`,
  'Pop!_OS': `1. Откройте Настройки → Клавиатура → Комбинации клавиш → Пользовательские комбинации.
2. Добавьте команду win11-clipboard-history и назначьте Super+V.

Если клавиши заняты центром уведомлений, выполните:
gsettings set org.gnome.shell.keybindings toggle-message-tray "['<Super><Shift>v']"
Если они используются для мозаичного размещения окон, измените назначение в настройках Pop Shell.`,
  'KDE Plasma': `1. Откройте Системные настройки → Комбинации клавиш → Пользовательские комбинации.
2. Создайте глобальную комбинацию «Команда/URL».
3. Название: История буфера обмена.
4. Назначьте Meta+V, команда: win11-clipboard-history.
Если Meta+V занята Klipper, измените её в настройках Klipper.`,
  XFCE: `1. Откройте Настройки → Клавиатура → Комбинации клавиш приложений.
2. Нажмите «Добавить», команда: win11-clipboard-history.
3. Назначьте Super+V.`,
  MATE: `1. Откройте Центр управления → Комбинации клавиш.
2. Добавьте комбинацию «История буфера обмена».
3. Команда: win11-clipboard-history
4. Назначьте Super+V.`,
  LXQt: `1. Откройте параметры LXQt → Комбинации клавиш.
2. Добавьте комбинацию «История буфера обмена».
3. Команда: win11-clipboard-history
4. Назначьте Meta+V.`,
  LXDE: `1. Откройте ~/.config/openbox/lxde-rc.xml.
2. Добавьте в раздел <keyboard>:
<keybind key="Super_L+v">
  <action name="Execute">
    <command>win11-clipboard-history</command>
  </action>
</keybind>
3. Выполните openbox --reconfigure.`,
  COSMIC: `1. Откройте Настройки → Клавиатура → Пользовательские комбинации.
2. Добавьте команду win11-clipboard-history.
3. Назначьте Super+V. При конфликте проверьте системные комбинации.`,
  i3: `1. Откройте ~/.config/i3/config.
2. Закомментируйте или удалите существующую строку bindsym $mod+v.
3. Добавьте:
bindsym $mod+v exec win11-clipboard-history
4. Перезагрузите конфигурацию: $mod+Shift+r.
Альтернативная комбинация:
bindsym Ctrl+Mod1+v exec win11-clipboard-history`,
  Sway: `1. Откройте ~/.config/sway/config.
2. Закомментируйте или удалите существующую строку bindsym $mod+v.
3. Добавьте:
bindsym $mod+v exec win11-clipboard-history
4. Перезагрузите конфигурацию: $mod+Shift+c.
Альтернативная комбинация:
bindsym Ctrl+Mod1+v exec win11-clipboard-history`,
  Hyprland: `1. Откройте ~/.config/hypr/hyprland.conf.
2. Закомментируйте или удалите существующее назначение bind = SUPER, V.
3. Добавьте:
bind = SUPER, V, exec, win11-clipboard-history
4. Конфигурация обновится автоматически (или Super+M).
Альтернативная комбинация:
bind = CTRL ALT, V, exec, win11-clipboard-history`,
}

export function manualInstructions(language: Language, desktop: string, original: string): string {
  if (language === 'en') return original
  return Object.prototype.hasOwnProperty.call(instructions, desktop)
    ? instructions[desktop]
    : generic
}
