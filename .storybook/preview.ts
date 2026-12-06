import { registerDefaultParts } from "@figurine/parts";
import type { Preview } from "@storybook/react-vite";

registerDefaultParts();

const preview: Preview = {
  parameters: { layout: "centered", backgrounds: { default: "light" } },
};

export default preview;
