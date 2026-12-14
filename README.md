# Видео для фотокниги «Даниэль. Его путь»

Откройте `spread-03-right.html` в браузере для локальной проверки. Кнопка «Смотреть видео» запускает ролик со звуком и запрашивает полноэкранный режим. На iPhone страница использует системный видеоплеер.

```text
book-video/
├── index.html
├── player.css
├── player.js
├── spread-04-left.html
├── spread-03-right.html
└── Content/
    ├── spread-04-left.jpg
    ├── spread-04-left.mp4
    ├── spread-03-right.jpg
    └── spread-03-right.mp4
```

Главная страница `index.html` открывает первый ролик. Для новых роликов добавляйте отдельные HTML-страницы на верхний уровень, а видео и заставки кладите в `Content`. Регистр в путях должен совпадать с именами файлов.

## Публикация через GitHub Pages

Создайте пустой репозиторий на GitHub. Выполните команды из папки `book-video`, подставив адрес своего репозитория.

```sh
git init -b main
git add .
git commit -m "Add first photobook video"
git remote add origin https://github.com/OWNER/REPOSITORY.git
git push -u origin main
```

В настройках репозитория откройте **Pages**, выберите **Deploy from a branch**, затем ветку **main** и папку **/(root)**. После публикации добавьте `spread-03-right.html` к адресу сайта GitHub Pages и откройте страницу по ссылке. Для QR-кода нужен адрес опубликованной страницы.

Следующие изменения отправляйте через `git add`, `git commit` и `git push`. GitHub Pages автоматически опубликует изменения из выбранной ветки. После печати QR-кода сохраняйте адрес страницы, даже если меняете видео в `Content`.
# daniel
