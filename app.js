const text = document.getElementById("job");
const display = document.querySelector("#display");
const jobEndDate = document.getElementById("date");

const addButton = document.getElementById("addButton");

text.classList.add("border", "rounded-md", "w-full", "p-2", "outline-none");

addButton.addEventListener("click", (e) => {
  e.preventDefault();

  const card = document.createElement("div");

  card.classList.add(
    "flex",
    "flex-col",
    "gap-4",
    "bg-white",
    "p-4",
    "rounded-md",
    "shadow-md",
    "border",
  );

  const content = document.createElement("p");
  content.innerText = text.value;
  content.classList.add("border", "p-2");

  const endDate = document.createElement("p");

  endDate.innerText = jobEndDate.value;

  content.classList.add("font-medium", "text-gray-700");

  const buttonGroup = document.createElement("div");
  buttonGroup.classList.add("flex", "gap-3", "justify-center");

  const editButton = document.createElement("button");
  editButton.innerText = "Edit";

  editButton.classList.add(
    "bg-yellow-400",
    "px-3",
    "py-1",
    "rounded-md",
    "text-sm",
    "font-medium",
  );

  const updateButton = document.createElement("button");
  updateButton.innerText = "Update";

  updateButton.classList.add(
    "bg-blue-500",
    "text-white",
    "px-3",
    "py-1",
    "rounded-md",
    "text-sm",
    "font-medium",
  );

  const deleteButton = document.createElement("button");
  deleteButton.innerText = "Delete";

  deleteButton.classList.add(
    "bg-red-500",
    "text-white",
    "px-3",
    "py-1",
    "rounded-md",
    "text-sm",
    "font-medium",
  );

  const completeGroup = document.createElement("div");
  completeGroup.classList.add("flex", "items-center", "gap-2");
  const markLabel = document.createElement("label");
  markLabel.innerText = "Completed";
  const markComplete = document.createElement("input");
  markComplete.type = "checkbox";
  completeGroup.append(markComplete, markLabel);
  buttonGroup.append(editButton, updateButton, deleteButton);
  card.append(content, endDate, buttonGroup, completeGroup);

  display.appendChild(card);

  text.value = "";
  jobEndDate.value = "";
  editButton.addEventListener("click", () => {
    const newJob = prompt("Enter new job", content.innerText);

    content.innerText = newJob;
  });

  updateButton.addEventListener("click", () => {
    const newDate = prompt("Enter new Date", endDate.innerText);
    endDate.innerText = newDate;
  });

  deleteButton.addEventListener("click", () => {
    card.remove();
  });

  markComplete.addEventListener("change", () => {
    if (markComplete.checked) {
      card.classList.remove("bg-white");
      card.classList.add("bg-green-200");
    } else {
      card.classList.remove("bg-green-200");
      card.classList.add("bg-white");
    }
  });
});
