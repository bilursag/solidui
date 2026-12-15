import './global.css';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, useColorScheme, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import {
  ArrowRightIcon, CopyIcon, DotsThreeIcon, EnvelopeSimpleIcon, FolderIcon, PencilSimpleIcon, GlobeIcon, GridFourIcon, HeartIcon, ListIcon, MoonIcon,
  BellIcon, GearIcon, TrayIcon, SlidersHorizontalIcon, SunIcon, TrashIcon,
  MagnifyingGlassIcon, PackageIcon, PlusIcon, ReceiptIcon, UsersIcon, HouseIcon,
  TextAlignCenterIcon, TextAlignLeftIcon, TextAlignRightIcon, TextBIcon, TextItalicIcon, TextUnderlineIcon,
} from 'phosphor-react-native';
import {
  Avatar, AvatarGroup, Badge, BrandGradient, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,
  Checkbox, Field, Fieldset, Input, QuantityStepper, RadioGroup, RadioGroupItem, Switch, Text, ThemeProvider, createTheme, cx, type ColorScheme,
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
  SegmentedControl, SegmentedControlItem, Textarea, NavItem, Tooltip, TooltipContent, TooltipTrigger, Navbar, NavbarActions, NavbarBrand, NavbarLinks, NavbarMenu,
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Tabs, TabsContent, TabsList, TabsTrigger, Toaster, toast,
  CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, Kbd, useTheme,
  Spinner, Skeleton, SkeletonText,
  Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger,
  Accordion, AccordionContent, AccordionItem, AccordionTrigger, Progress, Slider,
  Alert, AlertActions, AlertDescription, AlertTitle,
  Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
  Pagination,
  Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow, type TableSort,
  DatePicker, type DateRange, Separator, Toggle, ToggleGroup, ToggleGroupItem,
  Empty, EmptyActions, EmptyDescription, EmptyMedia, EmptyTitle,
  Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList, ComboboxTrigger, ComboboxValue,
  InputOTP, TimePicker, TagInput, FileUpload, type PickedFile,
} from '@bilursag/solidui-native';
import { fonts } from '@bilursag/solidui-native/fonts';
import * as DocumentPicker from 'expo-document-picker';
import Svg, { G, Path } from 'react-native-svg';

/** The two capsules of the SolidUI "S" (brand/isotipo.svg), in the color given. */
function SolidUIMark({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 343 343" aria-hidden>
      <G transform="translate(-86 -253)" fill={color}>
        <Path d="M218 449 C173 446 141 421 141 382 C141 355 157 334 182 322 L320 264 C346 253 373 265 384 290 C396 317 383 342 357 353 L229 403 C207 412 198 433 218 449 Z" />
        <Path d="M310 391 C357 398 388 423 388 461 C388 489 370 511 344 522 L195 584 C168 595 140 582 130 558 C118 532 132 504 158 493 L294 439 C317 430 331 407 310 391 Z" />
      </G>
    </Svg>
  );
}

// SolidUI's ink first (the default theme), then a few brand colors.
const brands = ['#181b1d', '#0053cc', '#0a7d5a', '#e11d48', '#f59e0b'];

const countries = [
  ['ar', 'Argentina'], ['br', 'Brazil'], ['ca', 'Canada'], ['cl', 'Chile'], ['co', 'Colombia'], ['de', 'Germany'],
  ['es', 'Spain'], ['fr', 'France'], ['gb', 'United Kingdom'], ['jp', 'Japan'], ['mx', 'Mexico'], ['pe', 'Peru'],
  ['us', 'United States'], ['uy', 'Uruguay'],
] as const;

function Screen({ scheme, onToggle, brand, onBrand }: {
  scheme: ColorScheme; onToggle: () => void; brand: string; onBrand: (b: string) => void;
}) {
  const insets = useSafeAreaInsets();
  const [saving, setSaving] = useState(false);
  const [qty, setQty] = useState(2);
  const [range, setRange] = useState('week');
  const [country, setCountry] = useState<string | undefined>(undefined);
  const [sort, setSort] = useState('new');
  const [screen, setScreen] = useState('inbox');
  const [section, setSection] = useState('orders');
  const [uploaded, setUploaded] = useState(5);
  const [volume, setVolume] = useState(60);
  const [price, setPrice] = useState([40, 160]);
  const [alertShown, setAlertShown] = useState(true);
  const [marks, setMarks] = useState<string[]>(['bold']);
  const [align, setAlign] = useState('left');
  const [saved, setSaved] = useState(false);
  const [homeCountry, setHomeCountry] = useState('cl');
  const [otpWrong, setOtpWrong] = useState(false);
  const [resultsPage, setResultsPage] = useState(6);
  const [totalSort, setTotalSort] = useState<TableSort>('descending');
  const [openOrder, setOpenOrder] = useState('#1044');
  const [delivery, setDelivery] = useState<Date>();
  const [trip, setTrip] = useState<DateRange>();
  const [pickup, setPickup] = useState<string>();
  const [topics, setTopics] = useState(['Design', 'React']);
  const [topicError, setTopicError] = useState<string>();
  const [attachments, setAttachments] = useState<PickedFile[]>([]);
  const [attachmentError, setAttachmentError] = useState<string>();
  const [palette, setPalette] = useState(false);
  const { colors } = useTheme();
  const run = (what: string) => {
    setPalette(false);
    toast({ title: what });
  };
  // Written once: a row in the bar when it's wide, a column in the menu drawer.
  const navLinks = (
    <NavbarLinks>
      <NavItem icon={GridFourIcon} active={section === 'overview'} onPress={() => setSection('overview')}>Overview</NavItem>
      <NavItem icon={ReceiptIcon} badge={4} active={section === 'orders'} onPress={() => setSection('orders')}>Orders</NavItem>
      <NavItem icon={UsersIcon} active={section === 'customers'} onPress={() => setSection('customers')}>Customers</NavItem>
    </NavbarLinks>
  );
  const icon = (Icon: typeof PlusIcon) => <Icon size={20} color={colors['ink-2']} />;
  return (
    <View className="flex-1 bg-canvas">
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <ScrollView contentContainerClassName="gap-6 px-4" contentContainerStyle={{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 48 }}>
        <BrandGradient style={{ borderRadius: 40 }}>
          <View className="gap-2 p-6">
            <Text variant="label" tone="on-brand">@bilursag/solidui-native</Text>
            <Text variant="display" tone="on-brand">SolidUI</Text>
            <Text variant="body-sm" tone="on-brand">Soft surfaces, pill controls and themes checked against WCAG.</Text>
          </View>
        </BrandGradient>

        <View className="flex-row items-center justify-between">
          <View className="flex-row gap-2">
            {brands.map((b) => (
              <Pressable
                key={b}
                accessibilityLabel={`Brand ${b}`}
                aria-selected={b === brand}
                onPress={() => onBrand(b)}
                className={cx('h-8 w-8 rounded-pill border-2', b === brand ? 'border-ink' : 'border-transparent')}
                style={{ backgroundColor: b }}
              />
            ))}
          </View>
          <Button variant="surface" size="xs" leftIcon={scheme === 'dark' ? SunIcon : MoonIcon} onPress={onToggle}>
            {scheme === 'dark' ? 'Light' : 'Dark'}
          </Button>
        </View>

        <Card>
          <CardHeader>
            <CardTitle>Buttons</CardTitle>
            <CardDescription>Seven variants, two shapes, loading and icons.</CardDescription>
          </CardHeader>
          <CardContent className="flex-row flex-wrap gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="surface">Surface</Button>
            <Button variant="tinted">Tinted</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Delete</Button>
            <Button variant="link">Link</Button>
            <Button
              loading={saving}
              onPress={() => {
                setSaving(true);
                setTimeout(() => setSaving(false), 1800);
              }}
            >
              Save
            </Button>
            <Button size="icon" icon={HeartIcon} accessibilityLabel="Like" />
            <Button shape="rounded" size="icon" variant="tinted" icon={HeartIcon} accessibilityLabel="Like" />
            <Button shape="rounded" variant="secondary">Rounded</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quantity</CardTitle>
            <CardDescription>The number rolls; past 1 or 10 it shakes and buzzes.</CardDescription>
          </CardHeader>
          <CardContent className="flex-row items-center justify-between">
            <QuantityStepper value={qty} onValueChange={setQty} min={1} max={10} accessibilityLabel="Tickets" />
            <QuantityStepper size="sm" defaultValue={0} step={5} accessibilityLabel="Minutes" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Switch</CardTitle>
            <CardDescription>The thumb slides on the spring and stretches while held.</CardDescription>
          </CardHeader>
          <CardContent className="flex-row items-center gap-4">
            <Switch defaultChecked accessibilityLabel="Order updates" />
            <Switch accessibilityLabel="Offers" />
            <Switch size="sm" defaultChecked accessibilityLabel="Small" />
            <Switch disabled accessibilityLabel="Disabled" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Checkbox and radio</CardTitle>
            <CardDescription>The whole row is pressable; the tick and the dot spring in.</CardDescription>
          </CardHeader>
          <Checkbox label="Remember me" description="For 30 days on this device." defaultChecked />
          <Checkbox label="Some selected" checked="indeterminate" />
          <Checkbox label="Disabled" disabled />
          <RadioGroup defaultValue="monthly" accessibilityLabel="Plan">
            <RadioGroupItem value="monthly" label="Monthly" description="$9 a month" />
            <RadioGroupItem value="yearly" label="Yearly" description="$90 a year" />
            <RadioGroupItem value="lifetime" label="Lifetime" disabled />
          </RadioGroup>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Segmented control</CardTitle>
            <CardDescription>The thumb slides on the spring, with a selection tick.</CardDescription>
          </CardHeader>
          <SegmentedControl value={range} onValueChange={setRange} accessibilityLabel="Range" block>
            <SegmentedControlItem value="day">Day</SegmentedControlItem>
            <SegmentedControlItem value="week">Week</SegmentedControlItem>
            <SegmentedControlItem value="month">Month</SegmentedControlItem>
          </SegmentedControl>
          <View className="flex-row gap-3">
            <SegmentedControl size="sm" defaultValue="list" accessibilityLabel="Layout">
              <SegmentedControlItem value="list" icon={ListIcon}>List</SegmentedControlItem>
              <SegmentedControlItem value="grid" icon={GridFourIcon}>Grid</SegmentedControlItem>
            </SegmentedControl>
            <SegmentedControl size="sm" shape="rounded" defaultValue="s" accessibilityLabel="Size">
              <SegmentedControlItem value="s">S</SegmentedControlItem>
              <SegmentedControlItem value="m">M</SegmentedControlItem>
              <SegmentedControlItem value="l" disabled>L</SegmentedControlItem>
            </SegmentedControl>
          </View>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Popover</CardTitle>
            <CardDescription>The web's floating panel opens as a bottom sheet on a phone.</CardDescription>
          </CardHeader>
          <CardContent className="flex-row">
            <Popover>
              <PopoverTrigger>
                <Button variant="secondary" leftIcon={SlidersHorizontalIcon}>Filters</Button>
              </PopoverTrigger>
              <PopoverContent>
                <PopoverHeader>
                  <PopoverTitle>Filters</PopoverTitle>
                  <PopoverDescription>The list updates as you choose.</PopoverDescription>
                </PopoverHeader>
                <Fieldset legend="Size" orientation="horizontal">
                  <Checkbox label="S" />
                  <Checkbox label="M" defaultChecked />
                  <Checkbox label="L" />
                </Fieldset>
                <PopoverClose>
                  <Button block>Done</Button>
                </PopoverClose>
              </PopoverContent>
            </Popover>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Breadcrumb</CardTitle>
            <CardDescription>Where the current screen sits; the middle levels fold into a menu.</CardDescription>
          </CardHeader>
          <CardContent>
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink icon={HouseIcon} onPress={() => toast({ title: 'Home' })}>Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink onPress={() => toast({ title: 'Orders' })}>Orders</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>#1042</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink>Projects</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <DropdownMenu>
                    <DropdownMenuTrigger>
                      <BreadcrumbEllipsis />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent title="More pages">
                      <DropdownMenuItem icon={FolderIcon}>Website redesign</DropdownMenuItem>
                      <DropdownMenuItem icon={FolderIcon}>Design system</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </BreadcrumbItem>
                <BreadcrumbSeparator>/</BreadcrumbSeparator>
                <BreadcrumbItem>
                  <BreadcrumbPage>Setting up payments, taxes and invoices</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>DatePicker</CardTitle>
            <CardDescription>The calendar opens in a bottom sheet; days give on the spring with a haptic.</CardDescription>
          </CardHeader>
          <CardContent>
            <Field label="Delivery date" hint="From today on.">
              <DatePicker value={delivery} onValueChange={setDelivery} min={new Date()} />
            </Field>
            <Field label="Fechas del viaje">
              <DatePicker
                mode="range"
                locale="es-CL"
                placeholder="Elige las fechas"
                value={trip}
                onValueChange={setTrip}
                labels={{ previousMonth: 'Mes anterior', nextMonth: 'Mes siguiente', today: 'hoy', dialog: 'Elige las fechas' }}
              />
            </Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>TimePicker</CardTitle>
            <CardDescription>Hours and minutes in a bottom sheet; the value is HH:mm.</CardDescription>
          </CardHeader>
          <CardContent>
            <Field label="Pickup time" hint={pickup ? `The value is "${pickup}".` : 'Every 15 minutes, 9 AM to 6 PM.'}>
              <TimePicker locale="en-US" value={pickup} onValueChange={setPickup} min="09:00" max="18:00" minuteStep={15} />
            </Field>
            <Field label="Hora de la reserva">
              <TimePicker
                locale="es-ES"
                placeholder="Elige una hora"
                defaultValue="20:30"
                labels={{ dialog: 'Elige una hora', hours: 'Horas', minutes: 'Minutos', done: 'Listo' }}
              />
            </Field>
          </CardContent>
        </Card>

        <Card padding="none">
          <CardHeader className="px-6 pt-6 pb-2">
            <CardTitle>Table</CardTitle>
            <CardDescription>Tap a row to pick it; tap Total to sort. Scrolls sideways under 380 pt.</CardDescription>
          </CardHeader>
          <Table variant="plain" size="sm" minWidth={380} columns={[{ width: 72 }, { flex: 1 }, { width: 92 }, { width: 84, align: 'end' }]}>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Status</TableHead>
                <TableHead sort={totalSort} onSort={() => setTotalSort((s) => (s === 'ascending' ? 'descending' : 'ascending'))}>
                  Total
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { id: '#1042', who: 'Ana Rojas', status: 'Paid', total: 120 },
                { id: '#1043', who: 'Diego Soto', status: 'Pending', total: 48.5 },
                { id: '#1044', who: 'Camila Pérez', status: 'Paid', total: 310 },
                { id: '#1045', who: 'Tomás Vidal', status: 'Refunded', total: 75.9 },
              ]
                .sort((a, b) => (totalSort === 'ascending' ? a.total - b.total : b.total - a.total))
                .map((o) => (
                  <TableRow key={o.id} selected={openOrder === o.id} onPress={() => setOpenOrder(o.id)}>
                    <TableCell>{o.id}</TableCell>
                    <TableCell>{o.who}</TableCell>
                    <TableCell>
                      <Badge variant={o.status === 'Paid' ? 'success' : o.status === 'Pending' ? 'warning' : 'secondary'}>{o.status}</Badge>
                    </TableCell>
                    <TableCell>{`$${o.total.toFixed(2)}`}</TableCell>
                  </TableRow>
                ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell>Total</TableCell>
                <TableCell />
                <TableCell />
                <TableCell>$554.40</TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pagination</CardTitle>
            <CardDescription>Page {resultsPage} of 20. On a phone: small with no siblings, or compact.</CardDescription>
          </CardHeader>
          <CardContent>
            <Pagination size="sm" siblingCount={0} page={resultsPage} count={20} onPageChange={setResultsPage} />
            <Pagination compact page={resultsPage} count={20} onPageChange={setResultsPage} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Alert</CardTitle>
            <CardDescription>A message that stays: tinted, with its mark in front.</CardDescription>
          </CardHeader>
          <CardContent>
            <Alert>
              <AlertTitle>Prices include taxes</AlertTitle>
              <AlertDescription>Shipping is added at checkout.</AlertDescription>
            </Alert>
            <Alert variant="success">
              <AlertTitle>Your order is on its way</AlertTitle>
            </Alert>
            <Alert variant="danger">
              <AlertTitle>We couldn’t save your changes</AlertTitle>
              <AlertDescription>Check your connection and try again.</AlertDescription>
            </Alert>
            {alertShown ? (
              <Alert variant="warning" onDismiss={() => setAlertShown(false)}>
                <AlertTitle>Two-step sign-in is off</AlertTitle>
                <AlertDescription>Turn it on so nobody else can get into your account.</AlertDescription>
                <AlertActions>
                  <Button size="xs">Turn it on</Button>
                </AlertActions>
              </Alert>
            ) : (
              <Button size="sm" variant="secondary" onPress={() => setAlertShown(true)}>Show the alert again</Button>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Separator</CardTitle>
            <CardDescription>A thin line across, up and down, or with text in the middle.</CardDescription>
          </CardHeader>
          <CardContent>
            <Separator />
            <View className="h-5 flex-row items-center gap-3">
              <Text variant="body-sm" weight="semibold" tone="ink-2">Docs</Text>
              <Separator orientation="vertical" />
              <Text variant="body-sm" weight="semibold" tone="ink-2">Components</Text>
            </View>
            <Separator>or</Separator>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Toggle</CardTitle>
            <CardDescription>Buttons that stay pressed: alone, or in a group with one or many on.</CardDescription>
          </CardHeader>
          <CardContent>
            <View className="flex-row flex-wrap items-center gap-3">
              <ToggleGroup type="multiple" value={marks} onValueChange={setMarks} accessibilityLabel="Text style">
                <ToggleGroupItem value="bold" icon={TextBIcon} accessibilityLabel="Bold" />
                <ToggleGroupItem value="italic" icon={TextItalicIcon} accessibilityLabel="Italic" />
                <ToggleGroupItem value="underline" icon={TextUnderlineIcon} accessibilityLabel="Underline" />
              </ToggleGroup>
              <Separator orientation="vertical" className="h-6" />
              <ToggleGroup type="single" value={align} onValueChange={setAlign} accessibilityLabel="Alignment">
                <ToggleGroupItem value="left" icon={TextAlignLeftIcon} accessibilityLabel="Align left" />
                <ToggleGroupItem value="center" icon={TextAlignCenterIcon} accessibilityLabel="Align center" />
                <ToggleGroupItem value="right" icon={TextAlignRightIcon} accessibilityLabel="Align right" />
              </ToggleGroup>
            </View>
            <View className="flex-row flex-wrap gap-2">
              <Toggle variant="secondary" icon={HeartIcon} pressed={saved} onPressedChange={setSaved}>
                {saved ? 'Saved' : 'Save'}
              </Toggle>
              <ToggleGroup type="single" variant="secondary" shape="rounded" size="sm" defaultValue="grid" accessibilityLabel="View">
                <ToggleGroupItem value="grid" icon={GridFourIcon}>Grid</ToggleGroupItem>
                <ToggleGroupItem value="list" icon={ListIcon}>List</ToggleGroupItem>
              </ToggleGroup>
            </View>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Empty</CardTitle>
            <CardDescription>What a list shows while it has nothing in it.</CardDescription>
          </CardHeader>
          <CardContent>
            <Empty variant="fill">
              <EmptyMedia icon={TrayIcon} />
              <EmptyTitle>No messages yet</EmptyTitle>
              <EmptyDescription>When someone writes to you, their message shows up here.</EmptyDescription>
              <EmptyActions>
                <Button size="sm" leftIcon={EnvelopeSimpleIcon}>Write a message</Button>
              </EmptyActions>
            </Empty>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>InputOTP</CardTitle>
            <CardDescription>A one-time code; the keyboard offers it from a text message. Try 424242.</CardDescription>
          </CardHeader>
          <CardContent className="gap-5">
            <Field
              label="Verification code"
              hint="We sent a 6-digit code to ada@example.com."
              error={otpWrong ? 'That code is not right.' : undefined}
            >
              <InputOTP
                groups={[3, 3]}
                onValueChange={() => setOtpWrong(false)}
                onComplete={(code) => (code === '424242' ? toast.success('Email verified') : setOtpWrong(true))}
              />
            </Field>
            <InputOTP length={4} size="sm" pattern="alphanumeric" accessibilityLabel="Room code" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>TagInput</CardTitle>
            <CardDescription>Return or a comma adds a tag; Backspace in the empty box removes the last.</CardDescription>
          </CardHeader>
          <CardContent>
            <Field label="Topics" hint="Up to 5, no repeats." error={topicError}>
              <TagInput
                value={topics}
                onValueChange={(next) => { setTopics(next); setTopicError(undefined); }}
                max={5}
                onReject={(tag, reason) =>
                  setTopicError(reason === 'max' ? 'Up to 5 topics.' : `${tag} is already there.`)
                }
                placeholder="Add a topic"
              />
            </Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>FileUpload</CardTitle>
            <CardDescription>Opens the document picker; images get a preview. Try a fourth file, or a video.</CardDescription>
          </CardHeader>
          <CardContent>
            <Field label="Attachments" error={attachmentError}>
              <FileUpload
                value={attachments}
                onValueChange={(next) => { setAttachments(next); setAttachmentError(undefined); }}
                accept="image/*, application/pdf"
                maxFiles={3}
                maxSize={10_000_000}
                onReject={(file, reason) =>
                  setAttachmentError(
                    reason === 'type' ? `${file.name} is not an image or a PDF.`
                      : reason === 'size' ? `${file.name} is over 10 MB.`
                      : reason === 'duplicate' ? `${file.name} is already attached.`
                      : 'Up to 3 files.',
                  )
                }
                pick={async ({ multiple, accept }) => {
                  const result = await DocumentPicker.getDocumentAsync({ multiple, type: accept.length ? accept : '*/*' });
                  return result.canceled ? null : result.assets;
                }}
                description="Images or PDFs, up to 10 MB. 3 at most."
              />
            </Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Combobox</CardTitle>
            <CardDescription>A long list in a sheet, with a search box that takes the keyboard.</CardDescription>
          </CardHeader>
          <CardContent>
            <Field label="Country">
              <Combobox value={homeCountry} onValueChange={setHomeCountry}>
                <ComboboxTrigger leftIcon={GlobeIcon}>
                  <ComboboxValue placeholder="Choose a country" />
                </ComboboxTrigger>
                <ComboboxContent title="Country" label="Search countries">
                  <ComboboxInput placeholder="Search countries…" />
                  <ComboboxList>
                    <ComboboxEmpty>No country found</ComboboxEmpty>
                    {countries.map(([code, name]) => (
                      <ComboboxItem key={code} value={code} keywords={[code]}>{name}</ComboboxItem>
                    ))}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Slider</CardTitle>
            <CardDescription>Touch anywhere on the track; the thumb grows on the spring while dragged.</CardDescription>
          </CardHeader>
          <CardContent>
            <Field label="Volume" hint={`${volume}%`}>
              <Slider value={volume} onValueChange={(v) => setVolume(v as number)} formatValue={(v) => `${v}%`} showValue />
            </Field>
            <Slider
              value={price}
              onValueChange={(v) => setPrice(v as number[])}
              max={200}
              step={5}
              minStepsBetweenThumbs={2}
              thumbLabels={['Minimum price', 'Maximum price']}
              formatValue={(v) => `$${v}`}
              showValue
            />
            <Text variant="body-sm">{`$${price[0]} – $${price[1]}`}</Text>
            <Slider size="sm" defaultValue={30} step={10} accessibilityLabel="Brightness" />
            <Slider defaultValue={70} disabled accessibilityLabel="Locked" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Progress</CardTitle>
            <CardDescription>Fills on the spring; without a value a segment sweeps across.</CardDescription>
          </CardHeader>
          <CardContent>
            <Progress
              value={uploaded}
              max={12}
              label="Uploading photos"
              showValue
              formatValue={(v, max) => `${v} of ${max}`}
              tone={uploaded === 12 ? 'success' : 'brand'}
            />
            <View className="flex-row gap-2">
              <Button size="sm" onPress={() => setUploaded((u) => Math.min(u + 3, 12))}>Add 3</Button>
              <Button size="sm" variant="ghost" onPress={() => setUploaded(0)}>Reset</Button>
            </View>
            <Progress accessibilityLabel="Loading" />
            <Progress value={86} tone="warning" size="sm" label="Storage" showValue />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Accordion</CardTitle>
            <CardDescription>One open at a time; the height grows in and the chevron turns over.</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible defaultValue="arrival">
              <AccordionItem value="arrival">
                <AccordionTrigger>When will my order arrive?</AccordionTrigger>
                <AccordionContent>
                  <Text variant="body-sm">In two to four working days. You get an email with the tracking link.</Text>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="returns">
                <AccordionTrigger>Can I return something?</AccordionTrigger>
                <AccordionContent>
                  <Text variant="body-sm">Yes, within 30 days and for free, at any pickup point.</Text>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="payment" disabled>
                <AccordionTrigger>Payment (disabled)</AccordionTrigger>
                <AccordionContent>
                  <Text variant="body-sm">Cards, Apple Pay and Google Pay.</Text>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            <Accordion type="multiple" variant="plain" defaultValue={['alerts']}>
              <AccordionItem value="alerts">
                <AccordionTrigger icon={SlidersHorizontalIcon}>Notifications</AccordionTrigger>
                <AccordionContent>
                  <View className="flex-row items-center justify-between">
                    <Text>Order updates</Text>
                    <Switch defaultChecked accessibilityLabel="Order updates" />
                  </View>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="address">
                <AccordionTrigger>Shipping address</AccordionTrigger>
                <AccordionContent>
                  <Text variant="body-sm">Av. Providencia 1208, Santiago.</Text>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Dialog</CardTitle>
            <CardDescription>A bottom sheet (drag it down), a centered window or a side drawer (drag it back).</CardDescription>
          </CardHeader>
          <CardContent className="flex-row flex-wrap gap-3">
            <Dialog>
              <DialogTrigger>
                <Button variant="tinted" leftIcon={SlidersHorizontalIcon}>Filters</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Filters</DialogTitle>
                  <DialogDescription>Narrow down the list.</DialogDescription>
                </DialogHeader>
                <SegmentedControl defaultValue="new" accessibilityLabel="Sort by" block>
                  <SegmentedControlItem value="new">Newest</SegmentedControlItem>
                  <SegmentedControlItem value="price">Price</SegmentedControlItem>
                  <SegmentedControlItem value="rating">Rating</SegmentedControlItem>
                </SegmentedControl>
                <Field label="Note" optional>
                  <Textarea rows={2} maxRows={5} placeholder="Anything else?" />
                </Field>
                <DialogClose>
                  <Button block size="lg">Show 48 results</Button>
                </DialogClose>
              </DialogContent>
            </Dialog>
            <Dialog>
              <DialogTrigger>
                <Button variant="destructive" leftIcon={TrashIcon}>Delete list</Button>
              </DialogTrigger>
              <DialogContent placement="center" size="sm">
                <DialogHeader>
                  <DialogTitle>Delete this list?</DialogTitle>
                  <DialogDescription>Its 12 items go with it.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose><Button variant="secondary" block>Cancel</Button></DialogClose>
                  <DialogClose><Button variant="destructive" block>Delete</Button></DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Dialog>
              <DialogTrigger>
                <Button variant="surface" leftIcon={ListIcon}>Menu</Button>
              </DialogTrigger>
              <DialogContent placement="left" size="sm">
                <DialogHeader>
                  <DialogTitle>SolidUI</DialogTitle>
                  <DialogDescription>Signed in as maria@example.com</DialogDescription>
                </DialogHeader>
                <View className="-mx-2 gap-1">
                  <DialogClose><Button variant="ghost" shape="rounded" block leftIcon={GridFourIcon}>Dashboard</Button></DialogClose>
                  <DialogClose><Button variant="ghost" shape="rounded" block leftIcon={TrayIcon}>Inbox</Button></DialogClose>
                  <DialogClose><Button variant="ghost" shape="rounded" block leftIcon={BellIcon}>Notifications</Button></DialogClose>
                  <DialogClose><Button variant="ghost" shape="rounded" block leftIcon={GearIcon}>Settings</Button></DialogClose>
                </View>
                <DialogFooter>
                  <DialogClose><Button variant="secondary" block>Sign out</Button></DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Fields</CardTitle>
          </CardHeader>
          <Field label="Email" hint="We never share it.">
            <Input placeholder="you@example.com" leftIcon={EnvelopeSimpleIcon} keyboardType="email-address" />
          </Field>
          <Field label="Promo code" optional error="This code has expired.">
            <Input defaultValue="SUMMER24" />
          </Field>
          <Field label="Country">
            <Select value={country} onValueChange={setCountry}>
              <SelectTrigger leftIcon={GlobeIcon}>
                <SelectValue placeholder="Choose a country" />
              </SelectTrigger>
              <SelectContent title="Country">
                {['Argentina', 'Brazil', 'Chile', 'Colombia', 'Mexico', 'Peru', 'Uruguay'].map((c) => (
                  <SelectItem key={c} value={c.toLowerCase()}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field label="Delivery notes" optional hint="It grows from 2 to 5 lines.">
            <Textarea rows={2} maxRows={5} placeholder="Leave it with the doorman." />
          </Field>
          <Field label="Tickets" hint="Up to 6 per order.">
            <QuantityStepper size="sm" defaultValue={2} max={6} />
          </Field>
          <Fieldset legend="Notify me about" error="Choose at least one.">
            <Checkbox label="Orders and deliveries" />
            <Checkbox label="Offers" />
          </Fieldset>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tabs</CardTitle>
          </CardHeader>
          <Tabs defaultValue="overview">
            <TabsList accessibilityLabel="Order" block>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="items">Items</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>
            <TabsContent value="overview"><Text variant="body" tone="ink-2">Paid · arriving Thursday.</Text></TabsContent>
            <TabsContent value="items"><Text variant="body" tone="ink-2">Cloud Lamp, Linen Throw.</Text></TabsContent>
            <TabsContent value="activity"><Text variant="body" tone="ink-2">Left the warehouse this morning.</Text></TabsContent>
          </Tabs>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Toast</CardTitle>
          </CardHeader>
          <CardContent className="flex-row flex-wrap gap-2">
            <Button variant="secondary" size="sm" onPress={() => toast({ title: 'Link copied' })}>Default</Button>
            <Button variant="secondary" size="sm" onPress={() => toast.success('Order placed', { description: 'Arriving Thursday.' })}>
              Success
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onPress={() => toast.error('Could not send', { action: { label: 'Retry', onPress: () => toast.success('Sent') } })}
            >
              Error
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Command</CardTitle>
            <CardDescription>A search sheet over places and actions. Try “csv” or “clients”.</CardDescription>
          </CardHeader>
          <CardContent className="flex-row items-center justify-between gap-3">
            <Button variant="secondary" size="sm" leftIcon={MagnifyingGlassIcon} onPress={() => setPalette(true)}>
              Search
            </Button>
            <Kbd keys="mod+k" />
          </CardContent>
          <CommandDialog open={palette} onOpenChange={setPalette} title="Orders app">
            <CommandInput placeholder="Search or jump to…" />
            <CommandList>
              <CommandEmpty>Nothing found.</CommandEmpty>
              <CommandGroup heading="Go to">
                <CommandItem leading={icon(ReceiptIcon)} onSelect={run}>Orders</CommandItem>
                <CommandItem leading={icon(UsersIcon)} keywords={['clients', 'people']} onSelect={run}>Customers</CommandItem>
                <CommandItem leading={icon(PackageIcon)} keywords={['catalog', 'stock']} onSelect={run}>Products</CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="Actions">
                <CommandItem leading={icon(PlusIcon)} onSelect={run}>New order</CommandItem>
                <CommandItem keywords={['download', 'csv']} onSelect={run}>Export orders</CommandItem>
                <CommandItem disabled>Archive the month</CommandItem>
              </CommandGroup>
            </CommandList>
          </CommandDialog>
        </Card>

        <Card variant="brand">
          <CardHeader>
            <CardTitle>Brand card</CardTitle>
            <CardDescription>On-brand text is picked for contrast.</CardDescription>
          </CardHeader>
          <CardFooter>
            <Button variant="surface" size="sm" rightIcon={ArrowRightIcon}>Continue</Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>DropdownMenu</CardTitle>
            <CardDescription>Actions in a bottom sheet, like an action sheet.</CardDescription>
          </CardHeader>
          <CardContent className="flex-row flex-wrap gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Button variant="secondary" size="icon" icon={DotsThreeIcon} accessibilityLabel="More actions" />
              </DropdownMenuTrigger>
              <DropdownMenuContent title="Weekend trip">
                <DropdownMenuItem icon={PencilSimpleIcon} onSelect={() => toast({ title: 'Renamed' })}>Rename</DropdownMenuItem>
                <DropdownMenuItem icon={CopyIcon} onSelect={() => toast({ title: 'Duplicated' })}>Duplicate</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="danger" icon={TrashIcon} onSelect={() => toast({ title: 'Deleted' })}>Delete</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Button variant="tinted" leftIcon={SlidersHorizontalIcon}>Sort</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Sort by</DropdownMenuLabel>
                <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
                  <DropdownMenuRadioItem value="new">Newest first</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="old">Oldest first</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Spinner and Skeleton</CardTitle>
            <CardDescription>A ring for work in progress, and placeholders in the shape of what's coming.</CardDescription>
          </CardHeader>
          <CardContent className="gap-5">
            <View className="flex-row items-center gap-4">
              <Spinner size="sm" />
              <Spinner />
              <Spinner size="lg" color={colors['brand-ink']} />
              <Button size="sm" loading>Pay</Button>
            </View>
            <View className="flex-row items-center gap-3" aria-busy>
              <Skeleton shape="circle" className="size-10" />
              <SkeletonText lines={2} className="flex-1" />
            </View>
            <Skeleton className="h-28 w-full" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tooltip</CardTitle>
            <CardDescription>Long-press a button to see its name.</CardDescription>
          </CardHeader>
          <CardContent className="flex-row gap-2">
            {([
              ['Copy link', CopyIcon],
              ['Add to favorites', HeartIcon],
              ['Edit', PencilSimpleIcon],
              ['Delete', TrashIcon],
            ] as const).map(([label, Icon]) => (
              <Tooltip key={label}>
                <TooltipTrigger>
                  <Button variant="secondary" size="icon-sm" icon={Icon} accessibilityLabel={label} onPress={() => toast({ title: label })} />
                </TooltipTrigger>
                <TooltipContent>{label}</TooltipContent>
              </Tooltip>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Navbar</CardTitle>
            <CardDescription>On a phone the links fold into the menu; tap a link to go there and close it.</CardDescription>
          </CardHeader>
          <View className="-mx-6 overflow-hidden">
            <Navbar safeArea={false} className="bg-surface">
              <NavbarBrand
                logo={<SolidUIMark size={28} color={colors.ink} />}
              >
                SolidUI
              </NavbarBrand>
              {navLinks}
              <NavbarActions>
                <Button variant="ghost" size="icon-sm" icon={MagnifyingGlassIcon} accessibilityLabel="Search" />
                <Avatar size="sm" name="Ana Pérez" />
              </NavbarActions>
              <NavbarMenu title="SolidUI" description="Signed in as ana@example.com">
                {navLinks}
                <DialogFooter>
                  <DialogClose><Button variant="secondary" block>Sign out</Button></DialogClose>
                </DialogFooter>
              </NavbarMenu>
            </Navbar>
          </View>
          <Text variant="body-sm">Current section: {section}</Text>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>NavItem</CardTitle>
            <CardDescription>Links for a menu or a drawer; tap one to make it current.</CardDescription>
          </CardHeader>
          <CardContent className="gap-1">
            <NavItem icon={GridFourIcon} active={screen === 'home'} onPress={() => setScreen('home')}>Dashboard</NavItem>
            <NavItem icon={TrayIcon} badge={3} active={screen === 'inbox'} onPress={() => setScreen('inbox')}>Inbox</NavItem>
            <NavItem icon={FolderIcon} active={screen === 'projects'} onPress={() => setScreen('projects')}>Projects</NavItem>
            <NavItem icon={GearIcon} disabled>Settings</NavItem>
          </CardContent>
        </Card>

        <View className="flex-row flex-wrap gap-2">
          {(['default', 'secondary', 'outline', 'brand', 'success', 'warning', 'danger'] as const).map((v) => (
            <Badge key={v} variant={v}>{v}</Badge>
          ))}
        </View>

        <Card>
          <CardHeader>
            <CardTitle>Avatar</CardTitle>
            <CardDescription>Initials until the picture loads, a status dot, and a group with +N.</CardDescription>
          </CardHeader>
          <CardContent className="gap-4">
            <View className="flex-row flex-wrap items-center gap-3">
              {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
                <Avatar key={size} size={size} name="Ana Pérez" />
              ))}
            </View>
            <View className="flex-row flex-wrap items-center gap-3">
              <Avatar size="lg" name="Tomás Rivas" status="online" />
              <Avatar size="lg" name="Lucía Mendoza" status="away" />
              <Avatar size="lg" name="Diego Fuentes" shape="rounded" status="busy" />
              <Avatar size="lg" status="offline" />
              <Avatar size="lg" name="Sofía Herrera" src="https://invalid.example/photo.jpg" />
            </View>
            <AvatarGroup max={3}>
              <Avatar name="Ana Pérez" />
              <Avatar name="Tomás Rivas" />
              <Avatar name="Lucía Mendoza" />
              <Avatar name="Diego Fuentes" />
              <Avatar name="Sofía Herrera" />
            </AvatarGroup>
          </CardContent>
        </Card>
      </ScrollView>
      <Toaster />
    </View>
  );
}

export default function App() {
  const system = useColorScheme();
  const [override, setOverride] = useState<ColorScheme | null>(null);
  const [brand, setBrand] = useState(brands[0]);
  const theme = useMemo(() => (brand === brands[0] ? createTheme() : createTheme({ brand })), [brand]);
  const [loaded] = useFonts(fonts);
  const scheme: ColorScheme = override ?? (system === 'dark' ? 'dark' : 'light');
  if (!loaded) return null;
  return (
    <SafeAreaProvider>
      <ThemeProvider scheme={scheme} theme={theme}>
        <Screen
          scheme={scheme}
          onToggle={() => setOverride(scheme === 'dark' ? 'light' : 'dark')}
          brand={brand}
          onBrand={setBrand}
        />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
