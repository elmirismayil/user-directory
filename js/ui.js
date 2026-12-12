// js/ui.js
const list = document.getElementById("list");
const msg = document.getElementById("msg");

export function showMessage(text, isError = false) {
  msg.textContent = text;
  msg.style.color = isError ? "crimson" : "gray";
}

// posts: array of titles for the open user, or null while loading
export function renderUsers(users, favs, openId, posts) {
  list.innerHTML = "";
  if (users.length === 0) return showMessage("No users found");
  showMessage(`${users.length} users`);

  for (const u of users) {
    const li = document.createElement("li");
    li.dataset.id = u.id;

    const btn = document.createElement("button");
    btn.className = "fav";
    btn.textContent = favs.includes(u.id) ? "★" : "☆";

    const name = document.createElement("span");
    name.className = "name";
    name.textContent = u.name;

    const info = document.createElement("span");
    info.textContent = ` - ${u.email} (${u.city})`;

    li.append(btn, " ", name, info);

    if (u.id === openId) {
      if (posts === null) {
        const p = document.createElement("p");
        p.textContent = "Loading posts...";
        li.append(p);
      } else {
        const ul = document.createElement("ul");
        for (const title of posts) {
          const item = document.createElement("li");
          item.textContent = title;
          ul.append(item);
        }
        li.append(ul);
      }
    }
    list.append(li);
  }
}
