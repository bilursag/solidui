import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/seo';
import { docsPages, findDocsPage } from '@/lib/docs-nav';
import { ThemingSection } from '@/components/guides';
import { ColorsSection, ElevationSection, MotionSection, ShapeSection, TypographySection } from '@/components/foundations';
import {
  AvatarSection, BadgeSection, ButtonSection, CardSection, CheckboxSection, CheckoutPattern, DialogSection, DropdownMenuSection, InputSection, NavItemSection, NavbarSection, SidebarSection, TooltipSection, QuantityStepperSection,
  RadioGroupSection, SegmentedControlSection, SelectSection, SwitchSection, TabsSection, TextareaSection, ToastSection,
  CommandSection, KbdSection, PopoverSection, AccordionSection, ProgressSection, SliderSection, AlertSection, BreadcrumbSection, PaginationSection, TableSection, DatePickerSection, SeparatorSection, ToggleSection, EmptySection, ComboboxSection, InputOTPSection, TimePickerSection, TagInputSection, FileUploadSection, FieldSection, SpinnerSection, SkeletonSection,
} from '@/components/components';
import {
  BentoSection, CtaBannerSection, DeviceFramesSection, FeatureSection, FooterSection, HeroSection, LandingPattern, LogoCloudSection,
  MarketingOverview, MarketingSectionSection, PricingSection, StatsSection, StepsSection, TestimonialSection,
} from '@/components/marketing-docs';

const sections: Record<string, React.ComponentType> = {
  theming: ThemingSection,
  colors: ColorsSection,
  typography: TypographySection,
  shape: ShapeSection,
  elevation: ElevationSection,
  motion: MotionSection,
  button: ButtonSection,
  input: InputSection,
  field: FieldSection,
  card: CardSection,
  badge: BadgeSection,
  avatar: AvatarSection,
  spinner: SpinnerSection,
  skeleton: SkeletonSection,
  'quantity-stepper': QuantityStepperSection,
  switch: SwitchSection,
  checkbox: CheckboxSection,
  'radio-group': RadioGroupSection,
  'segmented-control': SegmentedControlSection,
  textarea: TextareaSection,
  dialog: DialogSection,
  select: SelectSection,
  'dropdown-menu': DropdownMenuSection,
  accordion: AccordionSection,
  progress: ProgressSection,
  slider: SliderSection,
  tabs: TabsSection,
  'nav-item': NavItemSection,
  navbar: NavbarSection,
  sidebar: SidebarSection,
  breadcrumb: BreadcrumbSection,
  pagination: PaginationSection,
  table: TableSection,
  'date-picker': DatePickerSection,
  popover: PopoverSection,
  tooltip: TooltipSection,
  command: CommandSection,
  kbd: KbdSection,
  alert: AlertSection,
  separator: SeparatorSection,
  toggle: ToggleSection,
  empty: EmptySection,
  'input-otp': InputOTPSection,
  'time-picker': TimePickerSection,
  'tag-input': TagInputSection,
  'file-upload': FileUploadSection,
  combobox: ComboboxSection,
  toast: ToastSection,
  checkout: CheckoutPattern,
  marketing: MarketingOverview,
  hero: HeroSection,
  section: MarketingSectionSection,
  feature: FeatureSection,
  bento: BentoSection,
  'logo-cloud': LogoCloudSection,
  stats: StatsSection,
  steps: StepsSection,
  testimonial: TestimonialSection,
  pricing: PricingSection,
  'cta-banner': CtaBannerSection,
  footer: FooterSection,
  'device-frames': DeviceFramesSection,
  'landing-page': LandingPattern,
};

type Props = { params: Promise<{ slug: string }> };

/**
 * Every docs page is built at deploy time; any other slug is a 404. Pages with
 * the documentation layout have their own route (app/docs/<slug>/page.tsx).
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return docsPages.filter((p) => p.layout !== 'article').map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = findDocsPage((await params).slug);
  if (!found) return {};
  const { page } = found;
  return pageMetadata({ title: page.title ?? page.label, description: page.description, path: `/docs/${page.slug}` });
}

export default async function DocsSectionPage({ params }: Props) {
  const { slug } = await params;
  const Section = sections[slug];
  if (!Section) notFound();
  return <Section />;
}
