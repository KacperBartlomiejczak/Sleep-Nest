import i18n from "./index";
import { pl } from "./pl";
import { en } from "./en";

const keys = (o: object, prefix = ""): string[] =>
  Object.entries(o).flatMap(([k, v]) =>
    typeof v === "object" ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`],
  );

test("English has exactly the same keys as Polish", () => {
  expect(keys(en).sort()).toEqual(keys(pl).sort());
});

test("Polish is the fallback language", () => {
  expect(i18n.options.fallbackLng).toEqual(["pl"]);
});
