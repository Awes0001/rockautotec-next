// Customer review rules. Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { displayName, isValidRating, reviewProblem, REVIEW_MIN_BODY, type ReviewInput } from "../lib/reviews.ts";
import { can } from "../lib/roles.ts";

const ok: ReviewInput = {
  firstName: "Maria", lastName: "Gonzalez", email: "m@example.com", rating: 5, title: "", body: "x".repeat(REVIEW_MIN_BODY),
  vehicle: "", partPurchased: "", orderNumber: "", consent: true,
};

test("public review name shows first name and last initial only", () => {
  assert.equal(displayName("Maria", "gonzalez"), "Maria G.");
  assert.equal(displayName("  Jean  Luc ", "Picard"), "Jean Luc P.");
});

test("ratings must be whole numbers from 1 to 5", () => {
  for (const r of [1, 2, 3, 4, 5]) assert.ok(isValidRating(r));
  for (const r of [0, 6, 4.5, "5", null]) assert.equal(isValidRating(r), false);
});

test("a review needs name, valid email, rating, enough text and publishing consent", () => {
  assert.equal(reviewProblem(ok, true), null);
  assert.match(reviewProblem({ ...ok, lastName: "" }, true)!, /name/);
  assert.match(reviewProblem(ok, false)!, /email/);
  assert.match(reviewProblem({ ...ok, rating: 0 }, true)!, /rating/);
  assert.match(reviewProblem({ ...ok, body: "too short" }, true)!, /at least/);
  assert.match(reviewProblem({ ...ok, consent: false }, true)!, /publish/);
});

test("only owners and sales agents may moderate reviews", () => {
  assert.ok(can(["owner"], "reviews.moderate"));
  assert.ok(can(["sales"], "reviews.moderate"));
  assert.equal(can(["payment"], "reviews.moderate"), false);
  assert.equal(can(["shipping"], "reviews.moderate"), false);
});
