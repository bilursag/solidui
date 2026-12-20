import { Eyebrow, Section, SectionDescription, SectionHeader, SectionTitle } from '@bilursag/solidui-react';
import { CodeLines, alignLines } from './code-lines';
import { PlatformCode, type PlatformExample } from './platform-code';
import { platformExamples } from './platform-examples';

/**
 * The homepage's cross-platform section, after the theme preview: the same
 * component in React and React Native, line by line, with what stays and what
 * changes. A server component: the code is highlighted and aligned here, and
 * only the tabs, the platform switch and Copy run on the client.
 */
export function PlatformExperience() {
  const examples: PlatformExample[] = platformExamples.map((ex) => {
    const rows = alignLines(ex.web.split('\n'), ex.native.split('\n'));
    return {
      id: ex.id,
      label: ex.label,
      file: ex.file,
      shared: ex.shared,
      changes: ex.changes,
      panes: {
        web: { code: ex.web, lines: <CodeLines source={ex.web} rows={rows} side="a" label={`${ex.file}, React`} /> },
        native: {
          code: ex.native,
          lines: <CodeLines source={ex.native} rows={rows} side="b" label={`${ex.file}, React Native`} />,
        },
      },
    };
  });

  return (
    <Section aria-labelledby="platforms-title" spacing="none" className="py-20 sm:py-24 lg:py-28">
      <PlatformCode
        examples={examples}
        header={
          <SectionHeader align="start">
            <Eyebrow>Cross-platform</Eyebrow>
            <SectionTitle id="platforms-title">
              <span className="block">Learn once.</span>
              <span className="block text-ink-2">Build for both.</span>
            </SectionTitle>
            <SectionDescription>
              Shared component names, familiar props and one set of design tokens across React and React Native.
              Each platform keeps its own events, keyboards and icons, so switching doesn’t mean relearning your
              design system.
            </SectionDescription>
          </SectionHeader>
        }
      />
    </Section>
  );
}
