// Runs against the built CommonJS bundle, which the vitest suite does not cover.
const assert = require("node:assert");
const { IServAPI, IServAuthError } = require("../dist/index.cjs");

IServAPI.connect("iserv.invalid", "user", "password").then(
  () => assert.fail("connect() must fail for an unreachable server"),
  (error) => assert(error instanceof IServAuthError, error),
);
