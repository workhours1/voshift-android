const assert = require("node:assert/strict");
const { createRequire } = require("node:module");
const { promisify } = require("node:util");
const test = require("node:test");

test("the release runner refuses Bubblewrap's automatic ZIP installation", async () => {
  const fromBubblewrap = createRequire(require.resolve("@bubblewrap/core"));
  assert.equal(fromBubblewrap.resolve("extract-zip"), require.resolve("./index.cjs"));
  await assert.rejects(
    promisify(fromBubblewrap("extract-zip"))("unused.zip", {}),
    /Configure the runner's installed JDK and Android SDK/,
  );
});
