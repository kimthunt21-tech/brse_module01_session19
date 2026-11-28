let defaultCourses = [
  {
    id: 1,
    content: "Learn Javascript Session 01",
    dueDate: "2023-04-17",
    status: "Pending",
    assignedTo: "Anh Bách",
  },
  {
    id: 2,
    content: "Learn Javascript Session 2",
    dueDate: "2023-04-17",
    status: "Pending",
    assignedTo: "Lâm th`",
  },
  {
    id: 3,
    content: "Learn CSS Session 1",
    dueDate: "2023-04-17",
    status: "Pending",
    assignedTo: "Hiếu Ci ớt ớt",
  },
];

let courses = JSON.parse(localStorage.getItem("courses")) || defaultCourses;

let tbody = document.getElementById("tbody");

function saveData() {
  localStorage.setItem("courses", JSON.stringify(courses));
}

function showData() {
  tbody.innerHTML = courses
    .map(function (el, index) {
      return (
        "<tr>" +
        "<td>" + (index + 1) + "</td>" +
        "<td>" + el.content + "</td>" +
        "<td>" + el.dueDate + "</td>" +
        "<td>" + el.status + "</td>" +
        "<td>" + el.assignedTo + "</td>" +
        '<td class="action-buttons">' +
        '<button type="button" class="btn btn-sm btn-secondary" onclick="showEdit(' + el.id + ')">Sửa</button>' +
        '<button type="button" class="btn btn-sm btn-danger" onclick="handleDelete(' + el.id + ')">Xóa</button>' +
        "</td>" +
        "</tr>"
      );
    })
    .join("");
}

showData();
saveData();

function validateInput(form) {
  let content = form.content.value.trim();
  let dueDate = form.dueDate.value;
  let status = form.status.value;
  let assignedTo = form.assignedTo.value.trim();

  if (content === "") {
    alert("Vui lòng nhập Content!");
    return false;
  }

  if (dueDate === "") {
    alert("Vui lòng chọn Due date!");
    return false;
  }

  if (status !== "Pending" && status !== "Completed") {
    alert("Vui lòng chọn Status!");
    return false;
  }

  if (assignedTo === "") {
    alert("Vui lòng nhập Username!");
    return false;
  }

  return true;
}

let form = document.getElementById("form");

form.onsubmit = function (e) {
  e.preventDefault();

  if (!validateInput(form)) {
    return;
  }

  let id = Number(form.courseId.value);
  let index = courses.findIndex(function (el) {
    return el.id === id;
  });

  if (index !== -1) {
    let newEdit = {
      id: id,
      content: form.content.value.trim(),
      dueDate: form.dueDate.value,
      status: form.status.value,
      assignedTo: form.assignedTo.value.trim(),
    };

    courses[index] = newEdit;
    let button = form.querySelector("button");
    button.innerText = "Submit";
    form.courseId.value = "";
  } else {
    let newCourse = {
      id: Math.floor(Math.random() * 10000),
      content: form.content.value.trim(),
      dueDate: form.dueDate.value,
      status: form.status.value,
      assignedTo: form.assignedTo.value.trim(),
    };
    courses.push(newCourse);
  }

  saveData();
  showData();
  form.reset();
};

function handleDelete(id) {
  let index = courses.findIndex(function (el) {
    return el.id === id;
  });

  if (index !== -1) {
    courses.splice(index, 1);
    saveData();
  } else {
    alert("không tồn tại");
  }

  showData();
}

function showEdit(id) {
  let edit = courses.find(function (el) {
    return el.id === id;
  });
  let button = form.querySelector("button");

  if (edit) {
    form.courseId.value = edit.id;
    form.content.value = edit.content;
    form.dueDate.value = edit.dueDate;
    form.status.value = edit.status;
    form.assignedTo.value = edit.assignedTo;
    button.innerText = "Update";
  }
}