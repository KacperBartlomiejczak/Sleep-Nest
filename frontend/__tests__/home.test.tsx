import { render, screen } from "@testing-library/react-native";
import i18n from "../src/i18n";
import HomeScreen from "../app/(tabs)/index";

test("Home shows its title as a heading for screen readers", async () => {
  await i18n.changeLanguage("pl");
  await render(<HomeScreen />);
  expect(screen.getByRole("header", { name: "Start" })).toBeOnTheScreen();
});
