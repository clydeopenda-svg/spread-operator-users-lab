const combineUsers = require("./index");

test("returns an object", () => {
  const result = combineUsers(["a"], ["b"]);
  expect(typeof result).toBe("object");
});

test("has users and merge_date properties", () => {
  const result = combineUsers(["a"]);
  expect(result).toHaveProperty("users");
  expect(result).toHaveProperty("merge_date");
});

test("merges arrays correctly", () => {
  const result = combineUsers(["a", "b"], ["c"]);
  expect(result.users).toEqual(["a", "b", "c"]);
});