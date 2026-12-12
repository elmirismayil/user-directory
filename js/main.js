// js/main.js
import { getUsers } from "./api.js";
import { getPosts } from "./posts.js";
import { filterUsers, sortUsers } from "./filter.js";
import { KEYS, load, save, saveCache, loadCache } from "./storage.js";
import { renderUsers, showMessage } from "./ui.js";

// Reflection: Why should ui.js not call fetch or localStorage directly?
// Answer: Every module should do one job. ui.js only builds the page from the
// data it receives. If it also fetched data or used localStorage, the code
// would be mixed up and hard to change, test or reuse. For example, if the
// API URL or the storage format changes, only api.js or storage.js should
// need to change, not the UI code.

const state = {
  users: [],
  favs: load(KEYS.favs, []),
  search: "",
  favOnly: false,
  sort: "name",
  openId: null, // user whose posts are shown
  posts: null, // titles of that user's posts (null = loading)
};

function visibleUsers() {
  return sortUsers(filterUsers(state.users, state), state.sort);
}

const render = () =>
  renderUsers(visibleUsers(), state.favs, state.openId, state.posts);

document.getElementById("search").addEventListener("input", (e) => {
  state.search = e.target.value.trim().toLowerCase();
  render();
});

document.getElementById("favOnly").addEventListener("change", (e) => {
  state.favOnly = e.target.checked;
  render();
});

async function openPosts(id) {
  state.openId = id;
  const cached = loadCache(KEYS.posts + id); // one key per user
  if (cached) {
    state.posts = cached;
    render();
    return;
  }
  state.posts = null;
  render();
  try {
    const titles = await getPosts(id);
    saveCache(KEYS.posts + id, titles);
    if (state.openId !== id) return; // user clicked someone else
    state.posts = titles;
    render();
  } catch (err) {
    state.openId = null;
    render();
    showMessage(err.message, true);
  }
}

document.getElementById("sort").addEventListener("change", (e) => {
  state.sort = e.target.value;
  render();
});

document.getElementById("list").addEventListener("click", (e) => {
  const li = e.target.closest("li[data-id]");
  if (!li) return;
  const id = Number(li.dataset.id);

  if (e.target.matches(".fav")) {
    state.favs = state.favs.includes(id)
      ? state.favs.filter((f) => f !== id)
      : [...state.favs, id];
    save(KEYS.favs, state.favs);
    render();
  } else if (e.target.matches(".name")) {
    if (state.openId === id) {
      state.openId = null; // click again to hide
      render();
    } else {
      openPosts(id);
    }
  }
});

const refreshBtn = document.getElementById("refresh");

async function loadUsers(force = false) {
  const cached = force ? null : loadCache(KEYS.users);
  if (cached) {
    state.users = cached;
    render();
    showMessage(`${cached.length} users (from cache)`);
    return;
  }
  showMessage("Loading...");
  refreshBtn.disabled = true;
  try {
    state.users = await getUsers();
    saveCache(KEYS.users, state.users);
    render();
  } catch (err) {
    showMessage(err.message, true);
  } finally {
    refreshBtn.disabled = false;
  }
}

refreshBtn.addEventListener("click", () => loadUsers(true));
loadUsers();
