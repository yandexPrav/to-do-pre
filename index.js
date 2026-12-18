const defaultTasks = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

const loadTasks = () => {
	try {
		const savedTasks = localStorage.getItem("tasks");
		if (savedTasks === null) {
			return defaultTasks;
		}

		const tasks = JSON.parse(savedTasks);
		return Array.isArray(tasks) && tasks.every((task) => typeof task === "string")
			? tasks
			: defaultTasks;
	} catch {
		return defaultTasks;
	}
};

const createItem = (item) => {
	const template = document.getElementById("to-do__item-template");
	const clone = template.content.querySelector(".to-do__item").cloneNode(true);
	const textElement = clone.querySelector(".to-do__item-text");
	const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
	const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
	const editButton = clone.querySelector(".to-do__item-button_type_edit");

	let savedText = item;
	textElement.textContent = savedText;

	deleteButton.addEventListener("click", () => {
		clone.remove();
		items = getTasksFromDOM();
		saveTasks(items);
	});

	duplicateButton.addEventListener("click", () => {
		const itemName = textElement.textContent;
		const newItem = createItem(itemName);

		listElement.prepend(newItem);
		items = getTasksFromDOM();
		saveTasks(items);
	});

	editButton.addEventListener("click", () => {
		textElement.setAttribute("contenteditable", true);
		textElement.focus();
	});

	textElement.addEventListener("blur", () => {
		savedText = textElement.textContent.trim() || savedText;
		textElement.textContent = savedText;
		textElement.setAttribute("contenteditable", false);
		items = getTasksFromDOM();
		saveTasks(items);
	});

	return clone;
};

const getTasksFromDOM = () => {
	const itemsNamesElements = listElement.querySelectorAll(".to-do__item-text");
	const tasks = [];

	itemsNamesElements.forEach((itemElement) => {
		tasks.push(itemElement.textContent);
	});

	return tasks;
};

const saveTasks = (tasks) => {
	localStorage.setItem('tasks', JSON.stringify(tasks));
};

let items = loadTasks();

items.forEach((item) => {
	const listItem = createItem(item);
	listElement.append(listItem);
});

formElement.addEventListener("submit", (e) => {
	e.preventDefault();

	const item = inputElement.value.trim();
	if (!item) {
  		return;
	}
	const listItem = createItem(item);

	listElement.prepend(listItem);
	items = getTasksFromDOM();
	saveTasks(items);
	inputElement.value = "";

});
