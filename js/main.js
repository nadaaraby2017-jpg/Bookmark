
let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];

function addBookmark() {
  let name = document.getElementById("siteName").value.trim();
  let url = document.getElementById("siteURL").value.trim();
  let regex = /^(https?:\/\/)?([\w\-]+\.)+[\w]{2,}(\/\S*)?$/;

  if (name === "" || !regex.test(url)) {
    alert("⚠️ Please enter a valid name and URL");
    return;
  }

  bookmarks.push({ name, url });
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();

  // reset form
  document.getElementById("siteName").value = "";
  document.getElementById("siteURL").value = "";
}

function displayBookmarks() {
  let tbody = document.querySelector("#bookmarkTable tbody");
  tbody.innerHTML = "";
  bookmarks.forEach((bookmark, index) => {
    tbody.innerHTML += `
      <tr>
        <td class="fw-bold">${bookmark.name}</td>
        <td><button class="btn btn-visit btn-sm" onclick="visitBookmark('${bookmark.url}')">Visit</button></td>
        <td><button class="btn btn-delete btn-sm" onclick="deleteBookmark(${index})">Delete</button></td>
      </tr>
    `;
  });
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBookmarks();
}

function visitBookmark(url) {
  if (!url.startsWith("http")) url = "http://" + url;
  window.open(url, "_blank");
}
// Load saved bookmarks
displayBookmarks();
