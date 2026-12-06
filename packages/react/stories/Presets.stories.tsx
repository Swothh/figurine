import { generateCharacter, newsAnchorFemale, newsAnchorMale } from "@figurine/parts";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Character } from "../src";

const meta: Meta<typeof Character> = {
  title: "Karakterler/Hazır",
  component: Character,
  args: { size: 260, shading: true },
};
export default meta;
type Story = StoryObj<typeof Character>;

export const HaberSunucusuErkek: Story = { args: { spec: newsAnchorMale, title: "Erkek haber sunucusu" } };
export const HaberSunucusuKadin: Story = { args: { spec: newsAnchorFemale, title: "Kadın haber sunucusu" } };

export const YanYana: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 24 }}>
      <Character {...args} spec={newsAnchorMale} title="Erkek" />
      <Character {...args} spec={newsAnchorFemale} title="Kadın" />
    </div>
  ),
};

export const RastgeleNPC: StoryObj<{ seed: number; shading: boolean }> = {
  args: { seed: 1, shading: true },
  argTypes: { seed: { control: { type: "number", min: 0, step: 1 } } },
  render: ({ seed, shading }) => (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", maxWidth: 900 }}>
      {Array.from({ length: 8 }, (_, i) => (
        <Character key={i} spec={generateCharacter(seed * 100 + i)} size={160} shading={shading} />
      ))}
    </div>
  ),
};
