import { useMemo, useState } from "react";
import { Icon } from "@iconify/react";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { DangerTriangleIcon } from "@solar-icons/react/linear/danger-triangle";
import { CalendarIcon } from "@solar-icons/react/bold-duotone/calendar";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";
import { Tag } from "@/components/ui/tag";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Field, Input, Textarea } from "@/components/ui/field";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ChipGroup } from "@/components/ui/chip-group";
import { useToast } from "@/components/ui/toast";
import { EventCard } from "@/components/app/event-card";
import { ProfileCard } from "@/components/app/profile-card";
import { ScheduleGrid, type ScheduleEvent } from "@/components/app/schedule";
import { AppBottomNav, AppIconButton, AppMenuRow, AppTopBar } from "@/components/app/app-shell";
import { AppState, Skeleton } from "@/components/app/app-states";
import { colors, pastels, promptColors, radii, tokens } from "@/tokens";

const CORE = [
  { name: "Plum", hex: colors.plum, use: "Text, dark panels" },
  { name: "Cream", hex: colors.cream, use: "Page background" },
  { name: "Hot pink", hex: colors.hotPink, use: "Main buttons, highlights" },
  { name: "Orange", hex: colors.orange, use: "Ticker, second accent" },
  { name: "Violet", hex: colors.violet, use: "Small accents only" },
];

const PASTEL_LIST = [
  { name: "Pink", hex: pastels.pink },
  { name: "Lime", hex: pastels.lime },
  { name: "Blue", hex: pastels.blue },
  { name: "Yellow", hex: pastels.yellow },
  { name: "Lavender", hex: pastels.lavender },
  { name: "Peach", hex: pastels.peach },
];

const PROMPT_PALETTE = [
  { name: "Hot pink", hex: promptColors.hotPink },
  { name: "Orange", hex: promptColors.orange },
  { name: "Lime", hex: promptColors.lime },
  { name: "Sky blue", hex: promptColors.skyBlue },
  { name: "Lavender", hex: promptColors.lavender },
  { name: "Yellow", hex: promptColors.yellow },
  { name: "Soft pink", hex: promptColors.softPink },
];

const PANEL_SWATCHES = [
  { name: "Pink", color: "pink" },
  { name: "Lime", color: "lime" },
  { name: "Blue", color: "blue" },
  { name: "Yellow", color: "yellow" },
  { name: "Lavender", color: "lavender" },
  { name: "Peach", color: "peach" },
  { name: "Hot", color: "hot" },
  { name: "Orange", color: "orange" },
  { name: "Dark", color: "dark" },
] as const;

const SHADOW_SPECS = [
  { label: "shadow-app-xs", cls: "shadow-app-xs" },
  { label: "shadow-app-sm", cls: "shadow-app-sm" },
  { label: "shadow-app-md", cls: "shadow-app-md" },
  { label: "shadow-app-lg", cls: "shadow-app-lg" },
  { label: "shadow-app-xl", cls: "shadow-app-xl" },
  { label: "shadow-glow", cls: "shadow-glow" },
  { label: "shadow-action", cls: "shadow-action" },
];

const DAY_1_EVENTS: ScheduleEvent[] = [
  {
    id: "photo-walk",
    title: "Golden Jubilee photo walk",
    start: "2026-03-14T08:30:00",
    end: "2026-03-14T10:00:00",
    location: "Main Gate",
    category: "cultural",
    savedCount: 42,
    goingCount: 28,
    description: "Morning campus walk with film and phone shooters.",
  },
  {
    id: "hackathon",
    title: "Hackathon kickoff",
    start: "2026-03-14T09:30:00",
    end: "2026-03-14T12:00:00",
    location: "Auditorium",
    category: "technical",
    savedCount: 95,
    goingCount: 64,
    description: "24-hour campus build sprint. Teams of 2–4.",
  },
  {
    id: "vr-zone",
    title: "VR experience zone",
    start: "2026-03-14T10:00:00",
    end: "2026-03-14T11:30:00",
    location: "CRC 204",
    category: "workshops",
    savedCount: 31,
    goingCount: 19,
  },
  {
    id: "food-stalls",
    title: "Food stalls",
    start: "2026-03-14T12:00:00",
    end: "2026-03-14T14:00:00",
    location: "Central Lawn",
    category: "food",
    savedCount: 120,
    goingCount: 88,
  },
  {
    id: "battle-bands",
    title: "Battle of bands",
    start: "2026-03-14T17:30:00",
    end: "2026-03-14T19:30:00",
    location: "Open Air Theatre",
    category: "music",
    savedCount: 140,
    goingCount: 112,
    description: "Campus bands live under the stage lights.",
  },
];

const DAY_2_EVENTS: ScheduleEvent[] = [
  {
    id: "cricket",
    title: "Inter-college cricket",
    start: "2026-03-15T09:00:00",
    end: "2026-03-15T12:00:00",
    location: "Sports Ground",
    category: "sports",
    savedCount: 54,
    goingCount: 41,
  },
  {
    id: "open-mic",
    title: "Open mic night",
    start: "2026-03-15T18:00:00",
    end: "2026-03-15T20:00:00",
    location: "SAC Hall",
    category: "music",
    savedCount: 87,
    goingCount: 61,
  },
];

const DO_RULES = [
  "One pastel or one solid colour per post; hot pink is the highlight.",
  "Real campus photos always carry the photographer's credit.",
  "One 3D object per post at most.",
  "Sign every post with the @lifeatjntuh pill.",
  "Keep social grotesk headlines all caps and under six words.",
  "Use Solar linear icons across App kit screens.",
];

const DONT_RULES = [
  "Never mix two pastels fighting on the same surface.",
  "Don't use thick outlines or hard offset shadows — soft shadows only.",
  "Don't put text in the top 250px or bottom 300px of a story.",
  "Don't name admins — LifeOps credit goes to codenames.",
  "Don't hardcode hex values when a token or CSS variable exists.",
  "Don't use Fredoka for dense app lists — use Lexend + Plus Jakarta Sans.",
];

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-ploy-border-primary py-12">
      <Heading size="md">{title}</Heading>
      {intro ? (
        <Text tone="muted" className="mt-3 max-w-2xl">
          {intro}
        </Text>
      ) : null}
      <div className="mt-8">{children}</div>
    </section>
  );
}

function ToastDemo() {
  const toast = useToast();
  return (
    <div className="flex flex-wrap gap-2">
      <Button kit="app" size="sm" variant="secondary" onClick={() => toast({ title: "Saved to your schedule", tone: "success" })}>
        Success toast
      </Button>
      <Button kit="app" size="sm" variant="secondary" onClick={() => toast({ title: "Couldn't save", description: "Check your connection and try again.", tone: "error" })}>
        Error toast
      </Button>
    </div>
  );
}

function SheetDemo() {
  const [selectedDay, setSelectedDay] = useState("Day 1");
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button kit="app" size="sm" variant="primary">
          Open sheet
        </Button>
      </SheetTrigger>
      <SheetContent title="Fest dates" description="Pick which day of the fest you want to browse.">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {["Day 1", "Day 2", "Day 3"].map((day) => (
              <Button
                key={day}
                kit="app"
                size="sm"
                variant={selectedDay === day ? "primary" : "secondary"}
                onClick={() => setSelectedDay(day)}
              >
                {day}
              </Button>
            ))}
          </div>
          <SheetClose asChild>
            <Button kit="app" className="w-full">
              Save ({selectedDay})
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}

/** Demo page for the package. Not shipped in the npm package. */
export function Showcase() {
  const [chip, setChip] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [stall, setStall] = useState("Hall B, slot 14");
  const [scheduleDay, setScheduleDay] = useState("day1");
  const [scheduleCat, setScheduleCat] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(["hackathon"]);
  const [goingIds, setGoingIds] = useState<string[]>(["battle-bands"]);
  const [activeNav, setActiveNav] = useState("#home");

  const visibleScheduleEvents = useMemo(() => {
    const base = scheduleDay === "day1" ? DAY_1_EVENTS : DAY_2_EVENTS;
    if (!scheduleCat) return base;
    return base.filter((e) => e.category?.toLowerCase() === scheduleCat.toLowerCase());
  }, [scheduleDay, scheduleCat]);

  const toggleId = (list: string[], setList: (v: string[]) => void, id: string) => {
    setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  };

  return (
    <div>
      <Section id="colors" title="Colors" intro="Plum and cream do most of the work. Hot pink is the one loud color; pastels fill panels and backgrounds.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CORE.map((c) => (
            <div
              key={c.name}
              className="flex aspect-[4/3] flex-col justify-end rounded-card p-5"
              style={{ background: c.hex, color: c.name === "Cream" ? colors.plum : "#fff" }}
            >
              <p className="font-heading text-xl font-semibold">{c.name}</p>
              <p className="font-body text-sm opacity-80">{c.hex}</p>
              <p className="font-body text-xs opacity-70">{c.use}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3 lg:grid-cols-6">
          {PASTEL_LIST.map((p) => (
            <div
              key={p.name}
              className="flex aspect-square flex-col justify-end rounded-card p-5"
              style={{ background: p.hex, color: colors.plum }}
            >
              <p className="font-heading text-lg font-semibold">{p.name}</p>
              <p className="font-body text-xs opacity-75">{p.hex}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="type" title="Type" intro="Two headline fonts with clear jobs, Lexend for app screens, and Plus Jakarta Sans for everything else.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Panel color="white" className="flex flex-col">
            <Tag tone="dark" size="sm" className="self-start">Website headlines</Tag>
            <p className="mt-6 font-heading text-5xl font-bold leading-[0.95]">Find your people</p>
            <Text size="sm" tone="muted" className="mt-auto pt-8">
              Fredoka, 600 to 700. Sentence case. Friendly and soft.
            </Text>
          </Panel>
          <Panel color="dark" className="flex flex-col">
            <Tag tone="pink" size="sm" className="self-start">Social headlines</Tag>
            <Heading as="p" font="grotesk" size="xl" className="mt-6 text-white">
              Open mic night
            </Heading>
            <Text size="sm" tone="inverse-muted" className="mt-auto pt-8">
              Bricolage Grotesque, extra bold, condensed, all caps. Keep it under six words.
            </Text>
          </Panel>
          <Panel color="white" className="flex flex-col">
            <Tag tone="dark" size="sm" className="self-start">Body and buttons</Tag>
            <p className="mt-6 font-body text-xl font-medium leading-snug">
              Club events, campus photos, creator shoutouts and buddy apps. All in one place.
            </p>
            <Text size="sm" tone="muted" className="mt-auto pt-8">
              Plus Jakarta Sans, 400 for text, 600 to 700 for buttons, chips and labels.
            </Text>
          </Panel>
          <Panel color="lavender" className="flex flex-col">
            <Tag tone="dark" size="sm" className="self-start">App screens</Tag>
            <p className="mt-6 font-app text-3xl font-semibold leading-tight">Event Tracker</p>
            <Text size="sm" tone="muted" className="mt-auto pt-8">
              Lexend, 500 to 700 for app headings, buttons, tabs and labels.
            </Text>
          </Panel>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Panel color="white" className="space-y-4">
            <Tag tone="muted" size="sm">Round website scale</Tag>
            <Heading size="lg">Section title</Heading>
            <Heading size="md">Card title</Heading>
            <Heading size="sm">Small title</Heading>
          </Panel>
          <Panel color="dark" className="space-y-4">
            <Tag tone="pink" size="sm">Grotesk website scale</Tag>
            <Heading font="grotesk" size="lg" className="text-white">JOIN LIFEOPS</Heading>
            <Heading font="grotesk" size="md" className="text-white">CREATOR SHOUTOUT</Heading>
            <Heading font="grotesk" size="sm" className="text-white">THIS WEEK ON CAMPUS</Heading>
          </Panel>
        </div>
      </Section>

      <Section id="shapes" title="Shapes and 3D" intro="Soft, big corners everywhere — no thick outlines, no hard offset shadows.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Panel color="white">
            <p className="font-heading text-2xl font-semibold">32px</p>
            <Text size="sm" tone="muted" className="mt-1">Panels and cards (`radii.card`: {radii.card})</Text>
          </Panel>
          <Panel color="white">
            <p className="font-heading text-2xl font-semibold">16–24px</p>
            <Text size="sm" tone="muted" className="mt-1">Photos inside cards (`radii.photo`: {radii.photo})</Text>
          </Panel>
          <Panel color="white">
            <p className="font-heading text-2xl font-semibold">999px</p>
            <Text size="sm" tone="muted" className="mt-1">Buttons, chips and inputs (`radii.pill`: {radii.pill})</Text>
          </Panel>
          <Panel color="white">
            <p className="font-heading text-2xl font-semibold">16px</p>
            <Text size="sm" tone="muted" className="mt-1">App kit cards (`radii.app`: {radii.app})</Text>
          </Panel>
        </div>
        <div className="mt-4">
          <Text size="sm" tone="muted" className="mb-3">
            3D object prompt palette (1:1, transparent background, max 2 colours per object):
          </Text>
          <div className="flex flex-wrap gap-2">
            {PROMPT_PALETTE.map((c) => (
              <span
                key={c.name}
                className="inline-flex items-center gap-2 rounded-full bg-ploy-background-secondary px-3.5 py-1.5 font-body text-xs font-semibold shadow-app-xs"
              >
                <span className="size-3.5 rounded-full" style={{ background: c.hex }} />
                {c.name} <span className="font-mono text-ploy-text-secondary">{c.hex}</span>
              </span>
            ))}
          </div>
        </div>
      </Section>

      <Section id="components" title="Website parts" intro="The same Button, Panel, Tag, Field and Tabs the website uses.">
        <div className="flex flex-wrap items-center gap-2">
          <Button>Join the channel</Button>
          <Button variant="secondary">Follow on Instagram</Button>
          <Button variant="dark">See the roles</Button>
          <Button variant="soft">Share</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Text link</Button>
          <Button variant="google">Continue with Google</Button>
          <Button variant="danger" size="sm">Cancel ticket</Button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Tag tone="white">Club events</Tag>
          <Tag tone="dark">Curate</Tag>
          <Tag tone="pink">New</Tag>
          <Tag tone="pinkSoft" size="sm">Small chip</Tag>
          <Tag tone="lime">Sports</Tag>
          <Tag tone="blue">Workshops</Tag>
          <Tag tone="peach">Food</Tag>
          <Tag tone="muted">Draft</Tag>
          <Tag tone="role">Organizer</Tag>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
          {PANEL_SWATCHES.map((s) => (
            <Panel key={s.color} color={s.color} className="flex aspect-square items-end p-4">
              <span className="font-heading text-sm font-semibold">{s.name}</span>
            </Panel>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Panel color="pink">
            <Field label="Event name" htmlFor="demo-name" description="Shown on the schedule and in search.">
              <Input placeholder="Founders' Night" value={name} onChange={(e) => setName(e.target.value)} />
            </Field>
          </Panel>
          <Panel color="peach">
            <Field label="Stall slot" htmlFor="demo-stall" error="Pick a slot that isn't taken.">
              <Input value={stall} onChange={(e) => setStall(e.target.value)} />
            </Field>
          </Panel>
          <Panel color="lime">
            <Field label="About" htmlFor="demo-about">
              <Textarea placeholder="What's happening, who it's for." />
            </Field>
          </Panel>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <Tabs defaultValue="d1">
            <TabsList>
              <TabsTrigger value="d1">Day 1</TabsTrigger>
              <TabsTrigger value="d2">Day 2</TabsTrigger>
              <TabsTrigger value="d3">Day 3</TabsTrigger>
            </TabsList>
            <TabsContent value="d1">
              <Text size="sm">Pill tabs, for day switchers in Event Tracker.</Text>
            </TabsContent>
            <TabsContent value="d2">
              <Text size="sm">Day 2 content goes here.</Text>
            </TabsContent>
            <TabsContent value="d3">
              <Text size="sm">Day 3 content goes here.</Text>
            </TabsContent>
          </Tabs>

          <Tabs defaultValue="overview">
            <TabsList variant="underline">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="registrations">Registrations</TabsTrigger>
              <TabsTrigger value="stalls">Stalls</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <Text size="sm">Underline tabs for admin and organizer views.</Text>
            </TabsContent>
            <TabsContent value="registrations">
              <Text size="sm">Check-ins and attendee list.</Text>
            </TabsContent>
            <TabsContent value="stalls">
              <Text size="sm">Stall slot assignments.</Text>
            </TabsContent>
            <TabsContent value="settings">
              <Text size="sm">Event configuration and permissions.</Text>
            </TabsContent>
          </Tabs>
        </div>
      </Section>

      <Section id="app" title="App kit" intro="Lexend, soft plum-tinted shadows, and the interactive parts for Event Tracker and Buddy apps.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {SHADOW_SPECS.map((s) => (
            <div key={s.label} className={`rounded-app bg-ploy-background-secondary p-4 ${s.cls}`}>
              <p className="font-mono text-xs text-ploy-text-primary">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <ChipGroup
            label="Filter by category"
            allLabel="All events"
            options={["Music", "Workshops", "Sports", "Food"]}
            value={chip}
            onChange={setChip}
          />
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <EventCard
            title="Founders' Night"
            place="Main stage"
            time="Today, 7:00 PM"
            description="An evening with the people who started it all — stories, music and food under the big tree."
            category={{ label: "Music", tone: "pinkSoft" }}
          />
          <EventCard
            variant="photo"
            title="Flash mob"
            place="Central Lawn"
            time="Today, 5:30 PM"
            description="Show up by the steps at 5:20 PM."
            category={{ label: "Cultural", tone: "lavender" }}
            status="Sold out"
          />
          <div className="space-y-3">
            <EventCard
              variant="row"
              title="Golden Jubilee photo walk"
              place="Main Gate"
              time="8:30 AM"
              category={{ label: "Cultural", tone: "lavender" }}
            />
            <EventCard
              variant="row"
              title="Robotics showcase"
              place="CRC Lawn"
              time="2:00 PM"
              category={{ label: "Workshops", tone: "blue" }}
              status="Draft"
            />
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <ProfileCard
            name="Ananya Sen"
            handle="@ananya.jntuh"
            badge={{ label: "LifeOps Curate", tone: "pinkSoft" }}
            vibeStatus={{ icon: "solar:cup-hot-bold", text: "Canteen chai run" }}
            bio="Documenting campus life, open mics and late-evening walks around JNTUH."
            tags={["photography", "openmic", "chai"]}
            stats={{ mates: 48, events: 14, karma: 320 }}
          />
          <div className="space-y-4">
            <ProfileCard
              variant="compact"
              name="Aarav Shah"
              handle="@aarav.dev"
              badge={{ label: "Organizer", tone: "lime" }}
              vibeStatus={{ icon: "solar:code-bold", text: "Hackathon desk" }}
            />
            <Panel color="cream" className="space-y-5">
              <div>
                <p className="font-app text-base font-semibold">Sheet &amp; Toasts</p>
                <Text size="sm" tone="muted" className="mt-1">
                  Vaul bottom drawer and plum toast cards that hide after 3.5s.
                </Text>
                <div className="mt-4 flex flex-wrap gap-2">
                  <SheetDemo />
                  <ToastDemo />
                </div>
              </div>
            </Panel>
          </div>
        </div>

        <div className="mt-8 rounded-card bg-ploy-background-secondary p-4 shadow-app-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Tabs value={scheduleDay} onValueChange={setScheduleDay}>
              <TabsList>
                <TabsTrigger value="day1">Day 1</TabsTrigger>
                <TabsTrigger value="day2">Day 2</TabsTrigger>
              </TabsList>
            </Tabs>
            <ChipGroup
              label="Schedule category"
              allLabel="All"
              options={["Cultural", "Music", "Technical", "Workshops", "Sports", "Food"]}
              value={scheduleCat}
              onChange={setScheduleCat}
            />
          </div>
          <ScheduleGrid
            className="mt-4 h-[420px]"
            events={visibleScheduleEvents}
            startHour={8}
            endHour={21}
            scrollToHour={8}
            now={new Date("2026-03-14T11:15:00")}
            savedIds={savedIds}
            goingIds={goingIds}
            onToggleSave={(id) => toggleId(savedIds, setSavedIds, id)}
            onToggleGoing={(id) => toggleId(goingIds, setGoingIds, id)}
            empty={<AppState title="No events" body="Try another category or day." icon={CalendarIcon} />}
          />
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="overflow-hidden rounded-card border border-ploy-border-primary bg-ploy-background-primary shadow-app-md">
            <AppTopBar
              title="Event Tracker"
              trailing={
                <>
                  <AppIconButton icon={(p) => <Icon icon="solar:magnifer-linear" {...p} />} label="Search" />
                  <AppIconButton icon={(p) => <Icon icon="solar:bell-linear" {...p} />} label="Notifications" />
                </>
              }
            />
            <div className="space-y-3 p-4">
              <div className="overflow-hidden rounded-app bg-ploy-background-secondary shadow-app-xs">
                <AppMenuRow
                  icon={(p) => <Icon icon="solar:ticket-linear" {...p} />}
                  label="My tickets"
                  hint="2 upcoming"
                  tint="var(--panel-pink)"
                />
                <AppMenuRow
                  icon={(p) => <Icon icon="solar:settings-linear" {...p} />}
                  label="Settings"
                  hint="Notifications &amp; theme"
                  tint="var(--panel-blue)"
                />
              </div>
            </div>
            <AppBottomNav
              fixed={false}
              active={activeNav}
              items={[
                { label: "Home", href: "#home", icon: (p) => <Icon icon="solar:home-2-linear" {...p} /> },
                { label: "Schedule", href: "#schedule", icon: CalendarIcon },
                { label: "Tickets", href: "#tickets", icon: (p) => <Icon icon="solar:ticket-linear" {...p} /> },
                { label: "Profile", href: "#profile", icon: (p) => <Icon icon="solar:user-linear" {...p} /> },
              ]}
            />
            <div className="sr-only">{activeNav}</div>
          </div>

          <Panel color="white" className="space-y-4">
            <p className="font-app text-base font-semibold">Loading, empty &amp; error states</p>
            <div className="space-y-2">
              <Skeleton className="h-5 w-1/3" />
              <Skeleton className="h-14 w-full" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <AppState title="No events yet" body="Check back soon for new campus listings." icon={CalendarIcon} />
              <AppState
                tone="error"
                title="Couldn't load stalls"
                body="Check your connection and try again."
                icon={DangerTriangleIcon}
                action={
                  <Button kit="app" size="sm" variant="secondary" onClick={() => setActiveNav("#schedule")}>
                    Try again
                  </Button>
                }
              />
            </div>
          </Panel>
        </div>

        <Panel color="white" className="mt-4">
          <Text size="sm" tone="muted">
            Tokens in code: <code className="font-mono text-sm text-ploy-text-primary">tokens.colors.hotPink</code> is{" "}
            <code className="font-mono text-sm text-ploy-text-primary">{tokens.colors.hotPink}</code>, and{" "}
            <code className="font-mono text-sm text-ploy-text-primary">tokens.fonts.app</code> is{" "}
            <code className="font-mono text-sm text-ploy-text-primary">{tokens.fonts.app}</code>.
          </Text>
        </Panel>
      </Section>

      <Section id="rules" title="Rules" intro="Short checklist for keeping the site, socials and app screens consistent.">
        <div className="grid gap-4 md:grid-cols-2">
          <Panel color="lime">
            <Heading size="sm">Do</Heading>
            <ul className="mt-4 space-y-2.5 font-body text-sm">
              {DO_RULES.map((rule) => (
                <li key={rule} className="flex items-start gap-2.5">
                  <CheckCircleIcon className="mt-0.5 size-4 shrink-0" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel color="pink">
            <Heading size="sm">Don&apos;t</Heading>
            <ul className="mt-4 space-y-2.5 font-body text-sm">
              {DONT_RULES.map((rule) => (
                <li key={rule} className="flex items-start gap-2.5">
                  <DangerTriangleIcon className="mt-0.5 size-4 shrink-0" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </Section>
    </div>
  );
}
