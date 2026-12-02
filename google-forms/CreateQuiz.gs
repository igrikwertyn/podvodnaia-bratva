/**
 * Запускать в Google Apps Script: https://script.google.com/
 * Инструкция и ответы: google-forms/README.md.
 */
const CONFIG = {
  // Загрузи три картинки из папки images в папку Google Диска.
  // Вставь часть ссылки ПОСЛЕ /folders/ (без ?usp=sharing).
  imagesFolderId: "",
};

function createQuiz() {
  const properties = PropertiesService.getScriptProperties();
  const existingId = properties.getProperty("OCEAN_FORM_ID");
  if (existingId) {
    logLinks(FormApp.openById(existingId));
    return; // Повторный запуск показывает ссылки, не создавая копию.
  }
  if (!CONFIG.imagesFolderId.trim()) {
    throw new Error("Вставь ID папки с тремя картинками в CONFIG.imagesFolderId.");
  }
  const folder = DriveApp.getFolderById(CONFIG.imagesFolderId.trim());
  const images = ["anglerfish.png", "seahorse.png", "pufferfish.png"].map(function (name) {
    const files = folder.getFilesByName(name);
    if (!files.hasNext()) throw new Error("В папке Google Диска нет файла " + name);
    return files.next().getBlob();
  });

  const form = FormApp.create("Давай исследовать подводный мир вместе!");
  // Сохраняем ID сразу: при ошибке повторный запуск не создаст новую форму.
  properties.setProperty("OCEAN_FORM_ID", form.getId());
  form.setIsQuiz(true)
    .setDescription("Привет! Я Аня. Приглашаю тебя проверить знания о морских обитателях. Впереди 10 заданий разных типов. Внимательно читай подсказки: иногда правильных ответов несколько. Удачного погружения!")
    .setCollectEmail(false)
    .setProgressBar(true)
    .setShuffleQuestions(false)
    .setConfirmationMessage("Спасибо за погружение! Твои ответы сохранены. Часть заданий автор проверит вручную.");

  const sheet = SpreadsheetApp.create("Подводный мир — ответы участников");
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());
  properties.setProperty("OCEAN_SHEET_URL", sheet.getUrl());

  form.addImageItem().setTitle("Удильщик — житель океанских глубин")
    .setImage(images[0]).setWidth(550);
  choice(form.addMultipleChoiceItem(),
    "1. Правда ли, что глубоководный удильщик приманивает добычу светящейся «удочкой»?",
    ["Правда", "Неправда"], [0]);

  form.addImageItem().setTitle("Морской конёк")
    .setImage(images[1]).setWidth(550);
  choice(form.addMultipleChoiceItem(),
    "2. Кто у морских коньков вынашивает икру в специальной сумке?",
    ["Самка", "Самец", "Оба родителя по очереди"], [1]);

  form.addImageItem().setTitle("Рыба-шар")
    .setImage(images[2]).setWidth(550);
  choice(form.addCheckboxItem(),
    "3. Какие утверждения о рыбе-шаре верны?",
    ["При опасности она может раздуваться", "Все рыбы-шары безвредны", "Многие рыбы-шары ядовиты", "Она является млекопитающим"], [0, 2]);

  choice(form.addListItem(),
    "4. Какое животное — самая тяжёлая костная рыба среди перечисленных?",
    ["Морской конёк", "Рыба-луна", "Рыба-клоун"], [1]);

  form.addTextItem().setTitle("5. Сколько сердец у осьминога?")
    .setHelpText("Напиши ответ одним числом.").setRequired(true).setPoints(1);

  form.addGridItem().setTitle("6. Соотнеси морского обитателя с его особенностью")
    .setHelpText("В каждой строке выбери один ответ.")
    .setRows(["Удильщик", "Морской конёк", "Рыба-шар"])
    .setColumns(["Светящаяся приманка", "Цепкий хвост", "Раздувание при опасности"])
    .setRequired(true);

  form.addCheckboxGridItem().setTitle("7. Какие признаки подходят каждому животному?")
    .setHelpText("В каждой строке отметь ВСЕ подходящие признаки. В строке может быть несколько ответов.")
    .setRows(["Морской конёк", "Дельфин"])
    .setColumns(["Живёт в воде", "Дышит жабрами", "Дышит лёгкими"])
    .setRequired(true);

  choice(form.addMultipleChoiceItem(),
    "8. Правда ли, что дельфин — рыба?",
    ["Правда", "Неправда"], [1]);

  choice(form.addListItem(),
    "9. Как называют крошечные частички остатков организмов, которые опускаются из верхних слоёв воды и служат пищей жителям глубин?",
    ["Морской снег", "Морской лёд", "Коралловый песок"], [0]);

  choice(form.addCheckboxItem(),
    "10. Какие животные из списка относятся к млекопитающим?",
    ["Дельфин", "Акула", "Синий кит", "Морской конёк"], [0, 2]);

  properties.setProperty("OCEAN_FORM_COMPLETE", "true");
  logLinks(form);
}

function choice(item, title, options, correctIndexes) {
  item.setTitle(title).setRequired(true).setPoints(1);
  item.setChoices(options.map(function (text, index) {
    return item.createChoice(text, correctIndexes.indexOf(index) !== -1);
  }));
  return item;
}

function logLinks(form) {
  const properties = PropertiesService.getScriptProperties();
  console.log("Редактировать форму: " + form.getEditUrl());
  console.log("Ссылка для участников: " + form.getPublishedUrl());
  console.log("Таблица ответов: " + properties.getProperty("OCEAN_SHEET_URL"));
  if (properties.getProperty("OCEAN_FORM_COMPLETE") !== "true") {
    console.log("Создание не завершилось. Открой форму и проверь задания: повторный запуск не дописывает частичную форму.");
  }
}
