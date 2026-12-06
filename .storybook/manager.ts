import { addons } from "storybook/manager-api";
import { create } from "storybook/theming/create";

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "figurine",
    brandImage: "./logo/logo-transparent.svg",
    brandTarget: "_self",
    colorPrimary: "#c8323f",
    colorSecondary: "#2b3446",
  }),
});
