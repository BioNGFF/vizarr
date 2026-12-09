import { expect, test } from "vitest";
import { withAxisRoles } from "../src/utils";

const names = (axes: { name: string; type?: string }[]) => withAxisRoles(axes).map((a) => a.name);
const space = (...ns: string[]) => ns.map((name) => ({ name, type: "space" }));

test("Axes keep a name that is already a role, and the rest are inferred by type and order", () => {
  // Spec only recommends zyx: explicit x, y, z must not be relabelled by position.
  expect(names(space("x", "y", "z"))).toEqual(["x", "y", "z"]);
  expect(names([{ name: "T", type: "time" }, { name: "C", type: "channel" }, ...space("Z", "Y", "X")])).toEqual([
    "t",
    "c",
    "z",
    "y",
    "x",
  ]);
  expect(
    names([{ name: "time", type: "time" }, { name: "channel", type: "channel" }, ...space("depth", "Y", "X")]),
  ).toEqual(["t", "c", "z", "y", "x"]);
});
