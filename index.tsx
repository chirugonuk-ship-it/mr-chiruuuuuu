import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import heroCafe from "@/assets/hero-cafe.jpg";
import zoneStudy from "@/assets/zone-study.jpg";
import zoneMeeting from "@/assets/zone-meeting.jpg";
import zoneChill from "@/assets/zone-chill.jpg";
import menuCoffee from "@/assets/menu-coffee.jpg";
import menuChai from "@/assets/menu-chai.jpg";
import menuIndian from "@/assets/menu-indian.jpg";
import menuWestern from "@/assets/menu-western.jpg";
import menuDessert from "@/assets/menu-dessert.jpg";
import menuBakery from "@/assets/menu-bakery.jpg";
import menuDrinks from "@/assets/menu-drinks.jpg";
import menuBites from "@/assets/menu-bites.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Copper Chapter — Premium Campus Cafe & Study Lounge" },
      {
        name: "description",
        content:
          "Candlelit campus cafe with fast Wi-Fi, charging at every seat, student prices, Indian & western menu, WhatsApp ordering and online table booking.",
      },
      { property: "og:title", content: "The Copper Chapter — Premium Campus Cafe" },
      {
        property: "og:description",
        content:
          "Chill zones, meeting booths, buy 2 get 1 free, campus club loyalty. Book a table on WhatsApp.",
      },
      { property: "og:type", content: "restaurant.restaurant" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const WA_NUMBER = "917416290998";
const WA_DISPLAY = "+91 74162 90998";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=The+Copper+Chapter+Cafe";

function wa(message: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

const NAV = [
  { label: "Zones", href: "#zones" },
  { label: "Menu", href: "#menu" },
  { label: "Offers", href: "#offers" },
  { label: "Gallery", href: "#gallery" },
  { label: "Book", href: "#book" },
  { label: "Visit", href: "#visit" },
];

const PERKS = [
  { title: "300 Mbps Wi-Fi", copy: "Fibre line, no password walls, no timers." },
  { title: "Charging at every seat", copy: "Type-C, USB-A and 3-pin at all tables." },
  { title: "Student pricing", copy: "Show a valid campus ID, get 15% off, all day." },
  { title: "Open till 1 AM", copy: "Late submissions deserve late coffee." },
];

const ZONES = [
  {
    name: "The Quiet Chapter",
    img: zoneStudy,
    copy: "Library-calm desks, warm lamps and a no-speakerphone rule. Built for long study sessions and deep work.",
  },
  {
    name: "The Meeting Booths",
    img: zoneMeeting,
    copy: "Leather booths for four to six, screens on request. Ideal for client calls, interviews and startup stand-ups.",
  },
  {
    name: "The Chill Lounge",
    img: zoneChill,
    copy: "Velvet sofas, candles and flowers. Where the day slows down and the conversation stretches.",
  },
];

type MenuItem = { name: string; note: string; price: string };
type MenuSection = { id: string; title: string; img: string; items: MenuItem[] };

const MENU: MenuSection[] = [
  {
    id: "coffee",
    title: "Coffee",
    img: menuCoffee,
    items: [
      { name: "Slow-Brew Filter", note: "Chikmagalur single estate", price: "₹99" },
      { name: "Cappuccino", note: "Double shot, velvet foam", price: "₹139" },
      { name: "Cold Brew", note: "18-hour steep, orange peel", price: "₹159" },
      { name: "Hazelnut Latte", note: "House praline syrup", price: "₹169" },
    ],
  },
  {
    id: "tea",
    title: "Tea & Chai",
    img: menuChai,
    items: [
      { name: "Kadak Masala Chai", note: "Clay-pot brewed", price: "₹59" },
      { name: "Irani Chai", note: "Slow-reduced milk", price: "₹79" },
      { name: "Kashmiri Kahwa", note: "Saffron, almond", price: "₹129" },
      { name: "Lemon Iced Tea", note: "Fresh pressed", price: "₹99" },
    ],
  },
  {
    id: "indian",
    title: "Indian Plates",
    img: menuIndian,
    items: [
      { name: "Paneer Tikka Platter", note: "Charcoal grill, mint chutney", price: "₹229" },
      { name: "Samosa Chaat", note: "Curd, tamarind, pomegranate", price: "₹149" },
      { name: "Masala Fries", note: "Andhra chilli dust", price: "₹129" },
      { name: "Chicken 65 Bowl", note: "Curry leaf tempering", price: "₹249" },
    ],
  },
  {
    id: "western",
    title: "Western Plates",
    img: menuWestern,
    items: [
      { name: "Truffle Grilled Cheese", note: "Three-cheese, sourdough", price: "₹239" },
      { name: "Wood-Fired Margherita", note: "San Marzano, basil", price: "₹269" },
      { name: "Alfredo Fettuccine", note: "Cracked pepper, parmesan", price: "₹259" },
      { name: "Peri Peri Wrap", note: "Grilled veg or chicken", price: "₹199" },
    ],
  },
  {
    id: "bites",
    title: "Quick Bites",
    img: menuBites,
    items: [
      { name: "Loaded Nachos", note: "Cheddar, jalapeño, salsa", price: "₹189" },
      { name: "Classic Burger", note: "Smash patty, house sauce", price: "₹199" },
      { name: "Peri Fries", note: "Basket, two dips", price: "₹119" },
      { name: "Garlic Bread Sticks", note: "Herb butter", price: "₹109" },
    ],
  },
  {
    id: "bakery",
    title: "Bakery",
    img: menuBakery,
    items: [
      { name: "Butter Croissant", note: "Baked at 6 AM daily", price: "₹99" },
      { name: "Cinnamon Roll", note: "Cream cheese glaze", price: "₹119" },
      { name: "Sourdough Loaf", note: "48-hour ferment", price: "₹179" },
      { name: "Blueberry Muffin", note: "Crumb top", price: "₹89" },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    img: menuDessert,
    items: [
      { name: "Molten Lava Cake", note: "Vanilla bean scoop", price: "₹189" },
      { name: "Tiramisu", note: "Espresso soaked, mascarpone", price: "₹199" },
      { name: "Baked Cheesecake", note: "Blueberry compote", price: "₹209" },
      { name: "Gulab Jamun Sundae", note: "East meets west", price: "₹169" },
    ],
  },
  {
    id: "coolers",
    title: "Shakes & Soft Drinks",
    img: menuDrinks,
    items: [
      { name: "Belgian Chocolate Shake", note: "Thick pour", price: "₹179" },
      { name: "Virgin Mojito", note: "Mint, lime, soda", price: "₹129" },
      { name: "Cold Coffee Frappe", note: "Whipped cream", price: "₹159" },
      { name: "Masala Soda", note: "Jeera, black salt", price: "₹89" },
    ],
  },
];

const OFFERS = [
  {
    tag: "Every day",
    title: "Buy 2 Get 1 Free",
    copy: "On all coffees, chai and shakes. The third one is on the house, every single day.",
  },
  {
    tag: "Campus Club",
    title: "Loyalty that stacks",
    copy: "Every ₹100 earns a bean. 10 beans = a free plate. 25 beans = a reserved booth for a week.",
  },
  {
    tag: "Student ID",
    title: "Flat 15% off",
    copy: "Any valid campus ID from nearby colleges, no minimum bill, no time limit.",
  },
  {
    tag: "Weekdays 2–5 PM",
    title: "Study Hour bundle",
    copy: "Bottomless filter coffee plus a bakery pick at ₹149. Wi-Fi and a desk included.",
  },
  {
    tag: "Groups of 4+",
    title: "Table on us",
    copy: "Book a meeting booth for four or more and the booking fee is waived, with free refills of water and chai.",
  },
  {
    tag: "Birthdays",
    title: "Free dessert & candles",
    copy: "Tell us on WhatsApp a day ahead. Cake plating, candles and a corner table, arranged.",
  },
];

const GALLERY = [
  { img: heroCafe, caption: "The main hall at candle hour", span: "sm:col-span-2 sm:row-span-2" },
  { img: menuBakery, caption: "Bakery counter, 6 AM bake", span: "" },
  { img: zoneChill, caption: "Flowers on every lounge table", span: "" },
  { img: zoneStudy, caption: "Students' corner", span: "" },
  { img: menuDessert, caption: "Dessert by candlelight", span: "" },
  { img: zoneMeeting, caption: "Booths for the long talks", span: "sm:col-span-2" },
];

function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Perks />
        <Zones />
        <Menu />
        <Offers />
        <Gallery />
        <Booking />
        <Visit />
      </main>
      <Footer />
      <a
        href={wa("Hi Copper Chapter! I'd like to place an order.")}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-50 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:brightness-110"
      >
        Order on WhatsApp
      </a>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="leading-tight">
          <span className="block font-display text-xl tracking-wide text-cream">
            The Copper Chapter
          </span>
          <span className="eyebrow">Cafe &amp; Study House</span>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm text-muted-foreground transition hover:text-primary"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={wa("Hi! I'd like to book a table at The Copper Chapter.")}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-sm border border-primary/60 px-4 py-2 text-sm text-primary transition hover:bg-primary hover:text-primary-foreground sm:inline-block"
          >
            {WA_DISPLAY}
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="rounded-sm border border-border px-3 py-2 text-sm md:hidden"
          >
            Menu
          </button>
        </div>
      </div>
      {open && (
        <nav className="grid gap-1 border-t border-border/70 px-5 pb-4 pt-2 md:hidden">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="py-2 text-sm text-muted-foreground"
            >
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate">
      <img
        src={heroCafe}
        alt="Candlelit interior of The Copper Chapter with cream sofas, walnut tables and brass lamps"
        width={1920}
        height={1200}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[image:var(--gradient-veil)]" />
      <div className="relative mx-auto flex min-h-[86vh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 sm:pb-24">
        <p className="eyebrow rise">Two minutes from the campus gate</p>
        <h1 className="rise mt-4 max-w-3xl text-4xl leading-[1.05] text-cream sm:text-6xl md:text-7xl">
          Candlelight, strong coffee and a plug at every seat.
        </h1>
        <p className="rise mt-5 max-w-xl text-base text-cream/85 sm:text-lg">
          A premium neighbourhood cafe built for students who need to finish something and
          professionals who need somewhere worth meeting. Indian classics, western plates, and a
          bakery that opens before your first class.
        </p>
        <div className="rise mt-8 flex flex-wrap gap-3">
          <a
            href="#book"
            className="rounded-sm bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
          >
            Reserve a table
          </a>
          <a
            href="#menu"
            className="rounded-sm border border-cream/40 px-6 py-3 text-sm text-cream transition hover:border-primary hover:text-primary"
          >
            See the menu
          </a>
        </div>
      </div>
    </section>
  );
}

function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 max-w-2xl text-3xl sm:text-5xl">{title}</h2>
      {intro && <p className="mt-4 max-w-2xl text-muted-foreground">{intro}</p>}
      <div className="hairline my-10" />
      {children}
    </section>
  );
}

function Perks() {
  return (
    <div className="border-y border-border/70 bg-secondary/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {PERKS.map((p) => (
          <div key={p.title}>
            <h3 className="text-xl text-cream">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.copy}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Zones() {
  return (
    <Section
      id="zones"
      eyebrow="Three rooms, three moods"
      title="Pick the corner that matches your day."
      intro="Every zone carries the same warm light and the same fast Wi-Fi — only the volume changes."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {ZONES.map((z) => (
          <article key={z.name} className="card-warm group overflow-hidden rounded-sm">
            <div className="overflow-hidden">
              <img
                src={z.img}
                alt={z.name}
                loading="lazy"
                width={1024}
                height={768}
                className="h-56 w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl text-cream">{z.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{z.copy}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Menu() {
  return (
    <div className="candle-glow">
      <Section
        id="menu"
        eyebrow="Indian & western, all day"
        title="The menu, photographed honestly."
        intro="Prices are kept student-fair on purpose. Add a campus ID and take 15% off any of it."
      >
        <div className="grid gap-8 md:grid-cols-2">
          {MENU.map((s) => (
            <article key={s.id} className="card-warm overflow-hidden rounded-sm">
              <img
                src={s.img}
                alt={s.title}
                loading="lazy"
                width={900}
                height={900}
                className="h-52 w-full object-cover sm:h-64"
              />
              <div className="p-6">
                <h3 className="text-2xl text-cream">{s.title}</h3>
                <ul className="mt-5 space-y-4">
                  {s.items.map((i) => (
                    <li key={i.name} className="flex items-baseline gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-cream">{i.name}</p>
                        <p className="text-xs text-muted-foreground">{i.note}</p>
                      </div>
                      <span className="h-px flex-1 translate-y-[-2px] bg-border" />
                      <span className="text-sm text-primary">{i.price}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={wa(`Hi! I'd like to order from the ${s.title} menu.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-block text-sm text-primary underline-offset-4 hover:underline"
                >
                  Order {s.title.toLowerCase()} on WhatsApp →
                </a>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}

function Offers() {
  return (
    <div className="border-y border-border/70 bg-secondary/30">
      <Section
        id="offers"
        eyebrow="Campus Club"
        title="Rewards for showing up."
        intro="Stack them where it makes sense — student discount works alongside the daily buy 2 get 1 free."
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {OFFERS.map((o) => (
            <article key={o.title} className="card-warm rounded-sm p-6">
              <span className="eyebrow">{o.tag}</span>
              <h3 className="mt-3 text-2xl text-cream">{o.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{o.copy}</p>
            </article>
          ))}
        </div>
        <a
          href={wa("Hi! I'd like to join the Campus Club loyalty programme.")}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-block rounded-sm bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
        >
          Join the Campus Club
        </a>
      </Section>
    </div>
  );
}

function Gallery() {
  return (
    <Section
      id="gallery"
      eyebrow="Inside the room"
      title="Soft sofas, fresh flowers, cinematic light."
    >
      <div className="grid auto-rows-[200px] gap-4 sm:grid-cols-3">
        {GALLERY.map((g, idx) => (
          <figure
            key={idx}
            className={`group relative overflow-hidden rounded-sm border border-border ${g.span}`}
          >
            <img
              src={g.img}
              alt={g.caption}
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-[image:var(--gradient-veil)] p-4 text-xs text-cream/90">
              {g.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

function Booking() {
  const [form, setForm] = useState({
    name: "",
    guests: "2",
    date: "",
    time: "",
    zone: "The Quiet Chapter",
    seat: "Sofa corner",
    notes: "",
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const message = `Table booking — The Copper Chapter
Name: ${form.name || "-"}
Guests: ${form.guests}
Date: ${form.date || "-"}
Time: ${form.time || "-"}
Zone: ${form.zone}
Seating: ${form.seat}
Notes: ${form.notes || "-"}`;

  const field =
    "mt-1 w-full rounded-sm border border-input bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary";
  const label = "text-xs uppercase tracking-[0.2em] text-muted-foreground";

  return (
    <div className="candle-glow border-y border-border/70">
      <Section
        id="book"
        eyebrow="Online seat & table booking"
        title="Reserve your seat before the evening rush."
        intro="Fill this in and it opens WhatsApp with your booking ready to send. We confirm within a few minutes."
      >
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <form
            className="card-warm grid gap-5 rounded-sm p-6 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              window.open(wa(message), "_blank", "noreferrer");
            }}
          >
            <div className="sm:col-span-2">
              <label className={label} htmlFor="name">
                Name
              </label>
              <input
                id="name"
                required
                value={form.name}
                onChange={set("name")}
                className={field}
                placeholder="Your name"
              />
            </div>
            <div>
              <label className={label} htmlFor="guests">
                Guests
              </label>
              <select id="guests" value={form.guests} onChange={set("guests")} className={field}>
                {["1", "2", "3", "4", "5", "6", "8", "10+"].map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={label} htmlFor="date">
                Date
              </label>
              <input id="date" type="date" value={form.date} onChange={set("date")} className={field} />
            </div>
            <div>
              <label className={label} htmlFor="time">
                Time
              </label>
              <input id="time" type="time" value={form.time} onChange={set("time")} className={field} />
            </div>
            <div>
              <label className={label} htmlFor="zone">
                Zone
              </label>
              <select id="zone" value={form.zone} onChange={set("zone")} className={field}>
                {ZONES.map((z) => (
                  <option key={z.name} value={z.name}>
                    {z.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className={label} htmlFor="seat">
                Seating
              </label>
              <select id="seat" value={form.seat} onChange={set("seat")} className={field}>
                {["Sofa corner", "Window table", "Meeting booth", "Study desk", "Any seat"].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className={label} htmlFor="notes">
                Anything else
              </label>
              <textarea
                id="notes"
                rows={3}
                value={form.notes}
                onChange={set("notes")}
                className={field}
                placeholder="Birthday, projector, quiet corner…"
              />
            </div>
            <button
              type="submit"
              className="sm:col-span-2 rounded-sm bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
            >
              Send booking on WhatsApp
            </button>
          </form>

          <aside className="card-warm rounded-sm p-6">
            <h3 className="text-2xl text-cream">Booking notes</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>— Tables are held for 15 minutes past the booked time.</li>
              <li>— Study desks can be booked for up to 4 hours on weekdays.</li>
              <li>— Groups of 4+ get the booking fee waived.</li>
              <li>— Same-day bookings are best made on WhatsApp directly.</li>
            </ul>
            <div className="hairline my-6" />
            <p className="text-sm text-muted-foreground">Prefer to talk?</p>
            <a href={`tel:+${WA_NUMBER}`} className="mt-1 block text-xl text-primary">
              {WA_DISPLAY}
            </a>
          </aside>
        </div>
      </Section>
    </div>
  );
}

function Visit() {
  return (
    <Section
      id="visit"
      eyebrow="Find us"
      title="Two minutes from the campus gate."
      intro="Open 7:00 AM to 1:00 AM, all seven days. Tap below for live GPS directions."
    >
      <div className="grid gap-6 md:grid-cols-3">
        <div className="card-warm rounded-sm p-6">
          <h3 className="text-xl text-cream">Address</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            College Road, opposite the main campus gate.
            <br />
            Ground floor, brass-front building.
          </p>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block text-sm text-primary underline-offset-4 hover:underline"
          >
            Open live GPS location →
          </a>
        </div>
        <div className="card-warm rounded-sm p-6">
          <h3 className="text-xl text-cream">Hours</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Mon – Sun · 7:00 AM – 1:00 AM
            <br />
            Bakery counter from 6:30 AM
            <br />
            Study Hour · 2:00 – 5:00 PM
          </p>
        </div>
        <div className="card-warm rounded-sm p-6">
          <h3 className="text-xl text-cream">Order & book</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            WhatsApp for takeaway, delivery to hostels nearby, and table reservations.
          </p>
          <a
            href={wa("Hi! I'd like to place an order for pickup.")}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block text-sm text-primary underline-offset-4 hover:underline"
          >
            {WA_DISPLAY} →
          </a>
        </div>
      </div>
      <div className="card-warm mt-6 overflow-hidden rounded-sm">
        <iframe
          title="The Copper Chapter location map"
          src="https://www.openstreetmap.org/export/embed.html?bbox=78.45%2C17.42%2C78.52%2C17.47&layer=mapnik"
          className="h-80 w-full border-0 grayscale-[35%]"
          loading="lazy"
        />
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/70 bg-secondary/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-xl text-cream">The Copper Chapter</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Cafe, bakery and study house near campus.
          </p>
        </div>
        <div className="flex flex-wrap gap-5 text-sm text-muted-foreground">
          <a href="#menu" className="hover:text-primary">
            Menu
          </a>
          <a href="#book" className="hover:text-primary">
            Book a table
          </a>
          <a href={MAPS_URL} target="_blank" rel="noreferrer" className="hover:text-primary">
            Directions
          </a>
          <a href={wa("Hi!")} target="_blank" rel="noreferrer" className="hover:text-primary">
            {WA_DISPLAY}
          </a>
        </div>
      </div>
    </footer>
  );
}
