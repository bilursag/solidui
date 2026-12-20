import { Eyebrow, Section, SectionDescription, SectionHeader, SectionTitle } from '@bilursag/solidui-react';
import { ThemeBuilderLink, ThemePreviewControls } from './theme-preview-controls';
import { ThemePreviewStage } from './theme-preview-example';

/**
 * The homepage's theming section, after the component showcase: pick a brand
 * color (a preset or any hex) and see the theme SolidUI makes from it, in light
 * and dark, with its tokens and its contrast count. The color is the demos'
 * shared brand, so the hero and the showcase follow. Export and the detailed
 * contrast report stay in the theme builder. A server component; the controls
 * and the preview run on the client.
 */
export function ThemeBuilderPreview() {
  return (
    <Section aria-labelledby="theming-title" tone="panel">
      <div className="grid gap-10 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] xl:gap-16">
        <div className="flex flex-col gap-8 md:max-xl:grid md:max-xl:grid-cols-2 md:max-xl:items-end md:max-xl:gap-12 xl:pt-2">
          <SectionHeader align="start">
            <Eyebrow>Theming</Eyebrow>
            <SectionTitle id="theming-title">
              <span className="block">One color.</span>
              <span className="block text-ink-2">A complete theme.</span>
            </SectionTitle>
            <SectionDescription>
              Pick a brand color and SolidUI derives the rest: interactive states, readable text pairs and light and dark
              themes, checked for contrast and ready for web and native.
            </SectionDescription>
          </SectionHeader>
          <div className="flex flex-col gap-8">
            <ThemePreviewControls />
            <div>
              <ThemeBuilderLink />
            </div>
          </div>
        </div>
        <ThemePreviewStage />
      </div>
    </Section>
  );
}
