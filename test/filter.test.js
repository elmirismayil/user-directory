import { test } from "node:test";
import assert from "node:assert/strict";
import { filterUsers, sortUsers } from "../js/filter.js";

const users = [
  { id: 1, name: "Leanne Graham", city: "Gwenborough" },
  { id: 2, name: "Ervin Howell", city: "Wisokyburgh" },
  { id: 3, name: "Clementine Bauch", city: "McKenziehaven" },
];

test("search is case-insensitive", () => {
  const result = filterUsers(users, { search: "ERVIN" });
  assert.deepEqual(
    result.map((u) => u.id),
    [2],
  );
});

test("favorites only keeps saved ids", () => {
  const result = filterUsers(users, { favOnly: true, favs: [1, 3] });
  assert.deepEqual(
    result.map((u) => u.id),
    [1, 3],
  );
});

test("empty list gives an empty array", () => {
  assert.deepEqual(filterUsers([]), []);
});

test("throws if users is not an array", () => {
  assert.throws(() => filterUsers(null), TypeError);
});

test("sortUsers sorts by name", () => {
  const result = sortUsers(users, "name");
  assert.deepEqual(
    result.map((u) => u.id),
    [3, 2, 1],
  );
});

test("sortUsers sorts by city and keeps the input unchanged", () => {
  const result = sortUsers(users, "city");
  assert.deepEqual(
    result.map((u) => u.id),
    [1, 3, 2],
  );
  assert.equal(users[0].id, 1);
});
