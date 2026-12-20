<div align="center">

<img src="assets/preview.png" alt="LineMoosa — тренажёр минералогии" width="100%">

# LineMoosa

**Тренажёр минералогии и шкалы Мооса — целиком в одном HTML-файле.**

174 минерала · 65 горных пород · 9 режимов · 17 тем · офлайн · без сборки

[![GitHub Pages](https://img.shields.io/badge/демо-GitHub%20Pages-6f42c1?style=for-the-badge&logo=github)](https://amazingcodera.github.io/LineMoosa/)
[![Codeberg Pages](https://img.shields.io/badge/демо-Codeberg%20Pages-2185d0?style=for-the-badge&logo=codeberg&logoColor=white)](https://burgerbird.codeberg.page/LineMoosa/)
[![Release](https://img.shields.io/github/v/release/AmazingCoderA/LineMoosa?style=for-the-badge&color=22c55e)](https://github.com/AmazingCoderA/LineMoosa/releases)
[![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)](LICENSE)
[![HTML](https://img.shields.io/badge/HTML-CSS%20%2B%20JS-e34f26?style=for-the-badge&logo=html5&logoColor=white)](index.html)

[GitHub Pages](https://amazingcodera.github.io/LineMoosa/) · [Codeberg Pages](https://burgerbird.codeberg.page/LineMoosa/) · [Режимы](#режимы) · [Данные](#данные) · [API](#расширение) · [Запуск](#запуск)

</div>

---

## Что это

LineMoosa — визуальный тренажёр по минералогии на русском языке. Он помогает запомнить шкалу Мооса, формулы, классы минералов, горные породы и их свойства. Всё работает в браузере: без сервера, базы данных, npm и интернета.

Проект вырос из простого квиза в мини-справочник: 174 минерала, 65 пород, режим обучения, генератор вопросов «Угадай по описанию», банк из 375 тестовых вопросов с пояснениями, 136 карточек определений, интерактивная 3D-модель строения Земли, олимпиадная лента фактов и процедурная SVG-графика камней.

<table>
<tr>
<td width="50%">

### Учиться
- шкала Мооса с карточками;
- кликабельная стратиграфическая шкала: эры → периоды → события, породы и полезные ископаемые;
- 5 скороговорок-запоминалок для эр, периодов и шкалы Мооса;
- вкладка «Строение Земли»: вращаемая 3D-модель (геоид) с выбором реалистичности, пронумерованным порядком оболочек и границ, кнопками «Выше/Глубже» и границами Мохоровичича, Конрада, Гутенберга, Леманн и переходной зоной 410–660 км;
- справка «Геоид и форма Земли»: чем геоид отличается от шара и эллипсоида, почему Земля сплюснута у полюсов, WGS 84, EGM2020, квазигеоид;
- месторождения полезных ископаемых: определение, 8 генетических типов, примеры и таблица «что и где искать»;
- сравнение «кто кого царапает»;
- книга всех 174 минералов с блеском, спайностью, плотностью и парагенезисом;
- справочник 65 горных пород;
- олимпиадная лента фактов: свайпы, случайные карточки или чтение подряд;
- сортировка по твёрдости, названию, известности, распространённости и классу;
- единый поиск по минералам, породам, справочнику и тестам;
- категории и определения: классы, генезис, диагностика, выветривание, тектоника, геохимия, олимпиадные термины;
- бытовые ориентиры твёрдости.

</td>
<td width="50%">

### Играть
- 4 классических режима;
- «Угадай» с настройкой пула и факторов;
- тренировка по породам;
- тест: проверенные вручную вопросы, все вопросы или автотренировка;
- таймер, серии, XP и статистика;
- 17 тем, звук и конфетти.

</td>
</tr>
</table>

## Производительность и приложения

- Интерфейс оптимизирован для мгновенного отклика: статичный фон без «плавающих» blur-слоёв и полноэкранного зерна, без `backdrop-filter`, кэш карточек и поисковых индексов, debounce поиска, `content-visibility` для длинных списков; lite-профиль дополнительно отключает тени и canvas-частицы.
- PWA: `manifest.webmanifest` + service worker. После первого открытия сайт работает офлайн, его можно установить на телефон/десктоп.
- Android debug APK собран локально: `dist/LineMoosa-1.8.5-debug.apk` (debug-сборка, для релиза нужна подпись).
- Windows-сборки собраны локально: `dist/LineMoosa-1.8.5-x64-setup.exe` и `dist/LineMoosa-1.8.5-x64-portable.exe`.
- Linux AppImage/deb и macOS dmg/zip собираются workflow `.github/workflows/desktop.yml` на соответствующих ОС.
- План мобильной, Android- и десктопной оптимизации, календаря, стриков и экспорта: [`docs/PLAN-1.5.md`](docs/PLAN-1.5.md).

## Режимы

| Режим | Что делает | Очки |
| --- | --- | :---: |
| **Твёрдость** | по минералу выбрать ступень шкалы | да |
| **Минерал** | по ступени выбрать минерал | да |
| **Дуэль** | определить, кто кого царапает | да |
| **Формула** | узнать минерал по химической формуле | да |
| **Шкала Мооса** | обучение: шкала, сравнение, книга минералов и пород | нет |
| **Угадай** | собрать минерал по выбранным признакам | да |
| **Породы** | определить горную породу по описанию и составу | да |
| **Тест** | 375 вопросов с пояснениями и корректором ошибок: диагностика, теория, геология, география, олимпиада, минералы, породы, формулы, масштабы, геохронология, строение Земли и месторождения | да |
| **Поиск** | единый поиск по минералам, породам, справочнику и тестам | нет |

### «Угадай» — генератор с единственным ответом

Перед раундом можно выбрать:

- **пул**: 10 / 25 / 50 / 100 / 150 минералов;
- **сложность**: 3 / 4 / 5 вариантов ответа;
- **факторы**: описание, формула, твёрдость, класс, цвет, где встречается, применение;
- **минералы вне шкалы Мооса**.

Генератор добавляет уточняющие признаки до тех пор, пока правильный ответ не станет единственным среди всего пула. Варианты ответа берутся только из выбранного пула.

## Данные

| Коллекция | Количество | Файл |
| --- | ---: | --- |
| Эталоны шкалы Мооса | 10 | `js/data.js` |
| Минералы вне шкалы | 140 | `js/data-extra.js` |
| **Всего минералов** | **150** | `MineralDB.all` |
| Горные породы | 37 | `js/rocks.js` |
| Темы | 17 | `js/themes.js` + плагин |

У каждого минерала есть имя, формула, твёрдость, класс, цвет, описание, места находок, применение и факт. У каждой породы — тип, состав, текстура, происхождение, применение и факт.

## Запуск

Скачайте репозиторий и откройте `index.html` — этого достаточно.

```bash
git clone https://github.com/AmazingCoderA/LineMoosa.git
cd LineMoosa
```

Или поднимите локальный сервер:

```bash
python -m http.server 8000
# http://127.0.0.1:8000
```

> Интернет не нужен. Все стили, скрипты, звуки и графика генерируются локально.

## Управление

| Клавиша | Действие |
| --- | --- |
| `1`–`5` | выбрать вариант |
| `Space` / `Enter` | следующий вопрос |
| `H` | подсказка |
| `T` | следующая тема |
| `R` | новый раунд |
| `Esc` | закрыть панель или карточку |

## Настройки

Все настройки сохраняются в `localStorage` (`linemoosa.settings.v1`).

- звук и громкость;
- анимации: полные / сдержанные / выключены;
- таймер и длина раунда;
- сложность;
- шкала, формулы и факты во время ответа;
- конфетти и автопереход;
- **реалистичность камня** 0–100 % — процедурный SVG, не фотография;
- **скрывать камень** в вопросах;
- пул, сложность и факторы «Угадая»;
- минералы вне шкалы Мооса;
- сложность «Пород».

Тема, режим, акцент и статистика тоже сохраняются между визитами.

## Структура

```text
LineMoosa/
├─ index.html                  # разметка и подключение скриптов
├─ assets/preview.png          # превью для README
├─ css/styles.css              # дизайн-система, темы, адаптив
├─ js/
│  ├─ data.js                  # 10 эталонов Мооса + MineralDB
│  ├─ data-extra.js            # 137 дополнительных минералов
│  ├─ rocks.js                 # 37 пород + RockDB
│  ├─ themes.js                # 17 тем + ThemeKit
│  ├─ settings.js              # схема настроек + Settings
│  ├─ modes.js                 # 7 режимов + GameModes
│  ├─ plugins/theme-pack.js    # пример плагина
│  └─ app.js                   # движок, рендер, звук, статистика
├─ .github/workflows/pages.yml # GitHub Pages
├─ .gitlab-ci.yml              # GitLab Pages
└─ README.md
```

## Расширение

Публичный API доступен как `window.LineMoosa`. Скрипт плагина подключайте после `js/app.js`.

### Свой минерал

```js
MineralDB.register({
  id: 'amber',
  name: 'Янтарь',
  formula: 'C₁₀H₁₆O',
  hardness: 2.5,
  group: 'смола',
  color: '#ffd166',
  color2: '#b45309',
  description: 'Ископаемая смола, иногда с насекомыми внутри.',
  where: 'балтийское побережье',
  use: 'украшения, поделочный камень',
  hint: 'Мягче кальцита, твёрже гипса.',
  fact: 'Янтарь — не минерал, а окаменевшая смола.',
  quiz: false // true — добавить в режимы «Твёрдость/Минерал/Формула»
});
```

### Своя порода

```js
RockDB.register({
  id: 'my-rock',
  name: 'Моя порода',
  type: 'осадочная',
  composition: 'кварц, глина',
  texture: 'слоистая',
  color: '#aa9977',
  description: 'Короткое описание для справочника.',
  origin: 'как образовалась',
  use: 'где применяется',
  fact: 'Интересный факт.'
});
```

### Своя тема

```js
ThemeKit.register({
  id: 'my-theme',
  label: 'Моя тема',
  vibe: 'описание для превью',
  scheme: 'dark',
  bg: 'blobs',
  tokens: {
    '--bg': '#0a0713',
    '--panel': 'rgba(24, 16, 44, 0.6)',
    '--ink': '#f4ecff',
    '--accent': '#c084fc',
    '--accent-2': '#22d3ee'
  }
});
```

Неуказанные токены берутся из «Авроры». Тема сразу появляется в палитре.

### Свой режим

```js
GameModes.register({
  id: 'class',
  name: 'Класс',
  eyebrow: 'определите класс минерала',
  kind: 'quiz', // quiz | study | config
  generate(ctx) {
    const m = ctx.minerals[Math.floor(ctx.rand() * ctx.minerals.length)];
    return {
      mode: 'class',
      eyebrow: 'определите класс минерала',
      prompt: 'К какому классу относится ' + m.name + '?',
      display: { kind: 'mineral', mineral: m },
      options: [
        { label: m.group, correct: true },
        { label: 'сульфид', correct: false }
      ],
      hint: m.clue,
      fact: m.fact,
      subjectId: m.id
    };
  }
});
```

`ctx` содержит `minerals`, `pool`, `rocks`, `factors`, `tools`, `difficulty`, `lastId`, `rand`.

Режим должен вернуть ровно один `correct: true`. `display.kind` бывает `mineral`, `number`, `formula`, `duel`, `clues`. Для `clues` передайте `clues: [{ factor, label, value }]`.

- `kind: 'study'` — справочник без очков.
- `kind: 'config'` — сначала экран настройки, затем раунд.

### Своя настройка

```js
Settings.add({
  key: 'showRanks',
  label: 'Показывать ранги',
  hint: 'справка под карточкой',
  type: 'toggle', // toggle | select | range | color | multi
  default: true
});
```

`multi` принимает `options` и `default: []`.

### Плагин-функция

```js
LineMoosa.use(function (app) {
  app.toast('Плагин загружен');
  app.minerals.register({ /* ... */ });
});
```

События: `linemoosa:themes-schema`, `linemoosa:modes-schema`, `linemoosa:settings-schema`, `linemoosa:minerals-schema`, `linemoosa:rocks-schema`, `linemoosa:theme`, `linemoosa:setting`.

## Публичный API

```js
LineMoosa.version          // "1.8.5"
LineMoosa.themes           // ThemeKit
LineMoosa.modes            // GameModes
LineMoosa.settings         // Settings
LineMoosa.minerals         // MineralDB
LineMoosa.rocks            // RockDB
LineMoosa.stats()
LineMoosa.startRound()
LineMoosa.applyTheme(id)
LineMoosa.toast(text)
LineMoosa.confetti(n)
```

## Деплой

### GitHub Pages

Workflow `.github/workflows/pages.yml` публикует статический сайт при каждом пуше в `main`.

- Site: https://amazingcodera.github.io/LineMoosa/
- Actions: https://github.com/AmazingCoderA/LineMoosa/actions

### GitLab Pages

`.gitlab-ci.yml` собирает папку `public` и отдаёт её через GitLab Pages.

### Codeberg Pages

Сайт уже опубликован из ветки `pages`:

- **https://burgerbird.codeberg.page/LineMoosa/**
- Репозиторий: **https://codeberg.org/BurgerBird/LineMoosa**

Обновление Pages:

```bash
git push codeberg main:pages
```

## Технические заметки

- Никаких зависимостей и сборки: HTML, CSS и браузерный JavaScript.
- `localStorage`: настройки `linemoosa.settings.v1`, статистика `linemoosa.stats.v1`, тема `linemoosa.theme`, режим `linemoosa.mode`, акцент `linemoosa.accent`.
- Звук синтезируется через Web Audio API.
- «Реалистичность» — процедурная SVG-графика, а не настоящие фотографии.
- Шкала Мооса относительная: разница между соседними ступенями неодинакова, а твёрдость не равна прочности.
- Проверено в Chrome и Firefox; мобильная вёрстка — от 360 px.

---

<div align="center">

Сделано с любовью к камням · **LineMoosa v1.3**

</div>
