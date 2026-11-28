let defaultBookmarks = [
  { name: "GOOGLE - SEARCH ENGINE", url: "https://www.google.com" },
  { name: "YOUTUBE - VIDEO SHARING", url: "https://www.youtube.com" },
];

let bookmarks =
  JSON.parse(localStorage.getItem("bookmarks")) || defaultBookmarks;

let openModalBtn = document.getElementById("open-modal-btn");
let closeModalBtn = document.getElementById("close-modal-btn");
let modal = document.getElementById("bookmark-modal");
let form = document.getElementById("bookmark-form");
let nameInput = document.getElementById("website-name");
let urlInput = document.getElementById("website-url");
let bookmarkList = document.getElementById("bookmark-list");

function saveData() {
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
}

function getIconUrl(url) {
  let domain = new URL(url).hostname;
  return "https://www.google.com/s2/favicons?domain=" + domain + "&sz=32";
}

function renderBookmarks() {
  bookmarkList.innerHTML = "";

  for (let i = 0; i < bookmarks.length; i++) {
    let item = bookmarks[i];

    let div = document.createElement("div");
    div.className = "bookmark-item";

    let link = document.createElement("a");
    link.className = "bookmark-link";
    link.href = item.url;
    link.target = "_blank";

    let icon = document.createElement("img");
    icon.className = "bookmark-icon";
    icon.src = getIconUrl(item.url);
    icon.alt = item.name;

    let text = document.createElement("span");
    text.textContent = item.name;

    let delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "delete-btn";
    delBtn.textContent = "×";
    delBtn.onclick = function () {
      bookmarks.splice(i, 1);
      saveData();
      renderBookmarks();
    };

    link.appendChild(icon);
    link.appendChild(text);
    div.appendChild(link);
    div.appendChild(delBtn);
    bookmarkList.appendChild(div);
  }
}

openModalBtn.onclick = function () {
  modal.classList.remove("hidden");
  nameInput.focus();
};

closeModalBtn.onclick = function () {
  modal.classList.add("hidden");
  form.reset();
};

form.onsubmit = function (e) {
  e.preventDefault();

  let name = nameInput.value.trim();
  let url = urlInput.value.trim();

  if (name === "" || url === "") {
    alert("Vui lòng nhập đầy đủ Website Name và Website URL!");
    return;
  }

  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = "https://" + url;
  }

  bookmarks.push({ name: name, url: url });
  saveData();
  renderBookmarks();
  form.reset();
  modal.classList.add("hidden");
};

saveData();
renderBookmarks();