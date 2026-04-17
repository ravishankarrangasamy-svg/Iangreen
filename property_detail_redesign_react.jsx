import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bath,
  BedDouble,
  Building2,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  FileText,
  Heart,
  Mail,
  MapPin,
  Phone,
  Ruler,
  Share2,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';

type AgentPerson = {
  name: string;
  role: string;
};

type NearbyProperty = {
  title: string;
  price: string;
  status: string;
};

type PropertyData = {
  title: string;
  price: string;
  status: string;
  type: string;
  tenure: string;
  bedrooms: number;
  bathrooms: number;
  receptions: number;
  sizeSqft: string;
  sizeSqm: string;
  councilTax: string;
  parking: string;
  accessibility: string;
  intro: string;
  description: string[];
  highlights: string[];
  agent: {
    office: string;
    address: string;
    phone: string;
    agents: AgentPerson[];
  };
  nearby: NearbyProperty[];
};

type GalleryItem = {
  title: string;
  image: string;
};

const property: PropertyData = {
  title: "The Lane, Marlborough Place, St John's Wood, NW8",
  price: '£8,950,000',
  status: 'Reduced on 27/03/2026',
  type: 'Detached house',
  tenure: 'Freehold',
  bedrooms: 5,
  bathrooms: 5,
  receptions: 2,
  sizeSqft: '4,192 sq ft',
  sizeSqm: '389 sq m',
  councilTax: 'Band H',
  parking: 'Driveway parking for 4 to 5 cars',
  accessibility: 'Lateral living',
  intro:
    'Nestled within a private secure gated close of just eight exclusive residences, this remarkable detached house presents an exceptional opportunity for discerning buyers.',
  description: [
    'Spanning an impressive 4,192 sq ft, this post-war property underwent an extensive refurbishment and now delivers a more premium, contemporary living experience while retaining the scale expected in one of North West London’s most sought-after residential settings.',
    'Planning permission has been granted for a substantial basement beneath the existing footprint and partially below the rear garden, creating space for a spa area with pool and cinema room, together with additional bedrooms, utility areas and further internal alterations.',
    'The home offers two generous reception rooms, five well-appointed bedrooms, a spacious principal suite with separate dressing areas and bathrooms, and bright open-plan living space opening directly onto the private rear garden.',
  ],
  highlights: [
    'Private secure gated close',
    'Planning permission for basement extension',
    'Spa, pool and cinema potential',
    'Principal suite with dressing areas',
    'Open-plan living with garden access',
    "Rare off-street parking in St John's Wood",
  ],
  agent: {
    office: "Ian Green Residential, St John's Wood",
    address: "28 De Walden House, Allitsen Road, St John's Wood, London, NW8 7BA",
    phone: '020 7586 1000',
    agents: [
      { name: 'Cody Green', role: 'Property Consultant' },
      { name: 'Ian Green', role: 'Founder' },
      { name: 'Jake Green', role: 'Property Consultant' },
    ],
  },
  nearby: [
    { title: "Cavendish Avenue, St John's Wood, NW8", price: '£12,950,000', status: 'Sold' },
    { title: "Alma Square, St John's Wood, NW8", price: '£4,500,000', status: 'Sold' },
    { title: "Belgrave Gardens, St John's Wood, NW8", price: '£1,350,000', status: 'Sold' },
  ],
};

const gallery: GalleryItem[] = [
  {
    title: 'Front elevation',
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Formal reception room',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Kitchen and family space',
    image:
      'https://images.unsplash.com/photo-1600566753151-384129cf4e3e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Principal bedroom suite',
    image:
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Garden outlook',
    image:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80',
  },
];

const similarProperties = [
  { title: 'Hamilton Terrace, NW8', price: '£7,250,000', meta: '5 bed detached house' },
  { title: 'Wellington Road, NW8', price: '£6,950,000', meta: '4 bed family home' },
  { title: 'Cavendish Avenue, NW8', price: '£9,250,000', meta: '6 bed detached house' },
];

const statCards = [
  { label: 'Bedrooms', value: String(property.bedrooms), icon: BedDouble },
  { label: 'Bathrooms', value: String(property.bathrooms), icon: Bath },
  { label: 'Receptions', value: String(property.receptions), icon: Building2 },
  { label: 'Size', value: property.sizeSqft, icon: Ruler },
];

function runSanityChecks() {
  const checks = [
    { name: 'gallery has a hero image', pass: gallery.length > 0 },
    { name: 'gallery has thumbnail images', pass: gallery.length >= 4 },
    { name: 'property has description paragraphs', pass: property.description.length > 0 },
    { name: 'property has highlights', pass: property.highlights.length >= 4 },
    { name: 'property has nearby proofs', pass: property.nearby.length >= 3 },
  ];

  const failed = checks.filter((check) => !check.pass);
  if (failed.length > 0 && typeof console !== 'undefined') {
    console.warn('PropertyDetailRedesign sanity checks failed:', failed);
  }
}

runSanityChecks();

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="space-y-2">
      {eyebrow ? (
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-slate-500">{eyebrow}</p>
      ) : null}
      <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">{title}</h2>
      {subtitle ? <p className="max-w-3xl text-base leading-7 text-slate-600">{subtitle}</p> : null}
    </div>
  );
}

function GallerySection() {
  const [active, setActive] = useState(0);
  const current = gallery[active] ?? gallery[0];

  const previous = () => setActive((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  const next = () => setActive((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));

  return (
    <section className="grid gap-3 lg:grid-cols-[1.6fr_0.9fr]">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-slate-100 shadow-sm"
      >
        <img
          src={current.image}
          alt={current.title}
          className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[520px]"
        />

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-5 text-white">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm/6 text-white/80">Featured image</p>
              <h2 className="text-xl font-semibold sm:text-2xl">{current.title}</h2>
            </div>
            <div className="flex items-center gap-2">
              <Button size="icon" variant="secondary" className="rounded-full" onClick={previous}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="secondary" className="rounded-full" onClick={next}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-3">
        {gallery.slice(1, 5).map((item, index) => {
          const realIndex = index + 1;
          return (
            <button
              key={item.title}
              type="button"
              onClick={() => setActive(realIndex)}
              className="group relative overflow-hidden rounded-3xl bg-slate-100 text-left shadow-sm"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-[148px] w-full object-cover transition duration-300 group-hover:scale-105 sm:h-[200px] lg:h-[253px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4 text-sm font-medium text-white">{item.title}</div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function StickyEnquiryCard() {
  return (
    <Card className="sticky top-6 rounded-3xl border-slate-200 shadow-sm">
      <CardContent className="space-y-5 p-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Marketed by</p>
          <h3 className="text-xl font-semibold text-slate-900">{property.agent.office}</h3>
          <p className="text-sm leading-6 text-slate-600">{property.agent.address}</p>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <div className="mb-3 flex items-center gap-2 text-slate-900">
            <Phone className="h-4 w-4" />
            <span className="font-semibold">{property.agent.phone}</span>
          </div>
          <div className="space-y-2 text-sm text-slate-600">
            {property.agent.agents.map((person) => (
              <div key={person.name} className="flex items-center justify-between rounded-xl bg-white px-3 py-2">
                <div>
                  <div className="font-medium text-slate-900">{person.name}</div>
                  <div className="text-xs text-slate-500">{person.role}</div>
                </div>
                <Mail className="h-4 w-4 text-slate-400" />
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-3">
          <Button className="h-11 rounded-xl">Book a viewing</Button>
          <Button variant="outline" className="h-11 rounded-xl">
            Request details
          </Button>
          <Button variant="ghost" className="h-11 justify-start rounded-xl">
            <FileText className="mr-2 h-4 w-4" /> Download brochure
          </Button>
        </div>

        <Separator />

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
            <Calendar className="h-4 w-4" /> Arrange a private viewing
          </div>
          <Input placeholder="Full name" className="rounded-xl" />
          <Input placeholder="Email address" className="rounded-xl" />
          <Input placeholder="Phone number" className="rounded-xl" />
          <Textarea placeholder="Message" className="min-h-[110px] rounded-xl" />
          <Button className="w-full rounded-xl">Send enquiry</Button>
          <p className="text-xs leading-5 text-slate-500">
            Designed as a cleaner, higher-converting alternative to the current enquiry module.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function OverviewSection() {
  return (
    <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
      <div className="space-y-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Badge className="rounded-full bg-slate-900 px-3 py-1 text-white hover:bg-slate-900">
              {property.type}
            </Badge>
            <Badge variant="outline" className="rounded-full px-3 py-1 text-slate-600">
              {property.status}
            </Badge>
          </div>

          <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div className="space-y-2">
              <div className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">{property.price}</div>
              <h1 className="max-w-4xl text-2xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                {property.title}
              </h1>
              <div className="flex items-center gap-2 text-slate-600">
                <MapPin className="h-4 w-4" />
                <span>St John's Wood, London</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button variant="outline" className="rounded-xl">
                <Heart className="mr-2 h-4 w-4" /> Save
              </Button>
              <Button variant="outline" className="rounded-xl">
                <Share2 className="mr-2 h-4 w-4" /> Share
              </Button>
            </div>
          </div>

          <p className="max-w-4xl text-base leading-7 text-slate-600">{property.intro}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.label} className="rounded-2xl border-slate-200 shadow-sm">
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500">{item.label}</div>
                    <div className="text-lg font-semibold text-slate-900">{item.value}</div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <div className="lg:hidden">
        <StickyEnquiryCard />
      </div>
    </section>
  );
}

function HeroHighlightsBar() {
  const cards = [
    { label: 'Tenure', value: property.tenure },
    { label: 'Size', value: property.sizeSqft },
    { label: 'Parking', value: '4 to 5 cars' },
    { label: 'Council tax', value: property.councilTax },
  ];

  return (
    <div className="grid gap-3 rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 xl:grid-cols-4 xl:p-5">
      {cards.map((item) => (
        <div key={item.label} className="rounded-2xl bg-slate-50 px-4 py-4">
          <div className="text-xs font-medium uppercase tracking-[0.12em] text-slate-500">{item.label}</div>
          <div className="mt-1 text-base font-semibold text-slate-900">{item.value}</div>
        </div>
      ))}
    </div>
  );
}

function AgentStrip() {
  return (
    <section className="rounded-[2rem] border border-slate-200 bg-slate-50 p-5 sm:p-6">
      <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-slate-500">Marketed by</p>
          <div className="text-xl font-semibold text-slate-900">{property.agent.office}</div>
          <div className="text-sm leading-6 text-slate-600">{property.agent.address}</div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button className="rounded-xl">
            <Phone className="mr-2 h-4 w-4" /> Call agent
          </Button>
          <Button variant="outline" className="rounded-xl">
            <Mail className="mr-2 h-4 w-4" /> Email agent
          </Button>
        </div>
      </div>
    </section>
  );
}

function DetailsTabs() {
  const atAGlance = [
    ['Tenure', property.tenure],
    ['Size', `${property.sizeSqft} / ${property.sizeSqm}`],
    ['Council tax', property.councilTax],
    ['Parking', property.parking],
    ['Accessibility', property.accessibility],
  ];

  return (
    <Tabs defaultValue="description" className="space-y-6">
      <TabsList className="h-auto flex-wrap rounded-2xl bg-slate-100 p-1">
        <TabsTrigger value="description" className="rounded-xl px-4 py-2">
          Description
        </TabsTrigger>
        <TabsTrigger value="features" className="rounded-xl px-4 py-2">
          Key features
        </TabsTrigger>
        <TabsTrigger value="plans" className="rounded-xl px-4 py-2">
          Floorplans and EPC
        </TabsTrigger>
        <TabsTrigger value="location" className="rounded-xl px-4 py-2">
          Location
        </TabsTrigger>
      </TabsList>

      <TabsContent value="description" className="space-y-6">
        <Card className="rounded-3xl border-slate-200 shadow-sm">
          <CardContent className="space-y-5 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-semibold text-slate-900">Property description</h2>
              <Badge variant="outline" className="rounded-full">
                Refined content hierarchy
              </Badge>
            </div>
            {property.description.map((paragraph) => (
              <p key={paragraph} className="max-w-4xl text-base leading-8 text-slate-600">
                {paragraph}
              </p>
            ))}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="features" className="space-y-6">
        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="rounded-3xl border-slate-200 shadow-sm">
            <CardContent className="p-6 sm:p-8">
              <h2 className="mb-5 text-2xl font-semibold text-slate-900">Highlights</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {property.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4">
                    <div className="rounded-full bg-white p-1.5 text-slate-800 shadow-sm">
                      <Check className="h-4 w-4" />
                    </div>
                    <div className="text-sm leading-6 text-slate-700">{item}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-slate-200 shadow-sm">
            <CardContent className="space-y-4 p-6">
              <h2 className="text-2xl font-semibold text-slate-900">At a glance</h2>
              {atAGlance.map(([label, value]) => (
                <div key={label} className="flex items-start justify-between gap-4 rounded-2xl bg-slate-50 px-4 py-3">
                  <div className="text-sm text-slate-500">{label}</div>
                  <div className="text-right text-sm font-medium text-slate-900">{value}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </TabsContent>

      <TabsContent value="plans" className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          {['Floorplan', 'Energy performance certificate'].map((label) => (
            <Card key={label} className="overflow-hidden rounded-3xl border-slate-200 shadow-sm">
              <div className="flex h-[320px] items-center justify-center bg-[radial-gradient(circle_at_center,_#f8fafc,_#e2e8f0)]">
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 px-6 py-10 text-center backdrop-blur">
                  <FileText className="mx-auto mb-3 h-8 w-8 text-slate-500" />
                  <div className="text-lg font-semibold text-slate-900">{label}</div>
                  <div className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
                    Cleaner document presentation with dedicated space instead of burying assets below the fold.
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="location" className="space-y-6">
        <Card className="overflow-hidden rounded-3xl border-slate-200 shadow-sm">
          <CardContent className="p-0">
            <div className="flex h-[360px] items-center justify-center bg-[linear-gradient(135deg,#f8fafc,#e2e8f0)]">
              <div className="rounded-2xl bg-white px-6 py-5 text-center shadow-sm">
                <MapPin className="mx-auto mb-3 h-8 w-8 text-slate-700" />
                <div className="text-lg font-semibold text-slate-900">Interactive location panel</div>
                <div className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                  This redesign reserves a proper map block so transport, schools, and local lifestyle context can be surfaced more clearly.
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}

function SimilarProperties() {
  return (
    <section className="space-y-5">
      <SectionHeading
        eyebrow="More like this"
        title="Similar homes in St John's Wood"
        subtitle="Positioned above recently sold stock so users can continue browsing relevant available or comparable homes without losing momentum."
      />

      <div className="grid gap-4 md:grid-cols-3">
        {similarProperties.map((item) => (
          <Card key={item.title} className="overflow-hidden rounded-3xl border-slate-200 shadow-sm">
            <div className="h-44 bg-[linear-gradient(135deg,#dbe4ee,#eef2f7)]" />
            <CardContent className="space-y-2 p-5">
              <div className="text-xl font-semibold text-slate-900">{item.price}</div>
              <div className="text-sm font-medium text-slate-900">{item.title}</div>
              <div className="text-sm text-slate-600">{item.meta}</div>
              <Button variant="ghost" className="px-0 text-slate-900 hover:bg-transparent">
                View property
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function NearbyProperties() {
  return (
    <section className="space-y-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-slate-500">Local proof</p>
          <h2 className="text-2xl font-semibold text-slate-900">Recently sold in St John's Wood</h2>
        </div>
        <Button variant="outline" className="rounded-xl">
          View more sold homes
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {property.nearby.map((item) => (
          <Card key={item.title} className="overflow-hidden rounded-3xl border-slate-200 shadow-sm">
            <div className="h-44 bg-[linear-gradient(135deg,#cbd5e1,#e2e8f0)]" />
            <CardContent className="space-y-3 p-5">
              <Badge variant="secondary" className="rounded-full">
                {item.status}
              </Badge>
              <div className="text-xl font-semibold text-slate-900">{item.price}</div>
              <div className="text-sm leading-6 text-slate-600">{item.title}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default function PropertyDetailRedesign() {
  const breadcrumb = useMemo(
    () => ['Home', 'Properties for sale', "St John's Wood"],
    []
  );

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center gap-3 text-sm text-slate-500">
          {breadcrumb.map((item, index) => (
            <React.Fragment key={item}>
              {index < breadcrumb.length - 1 ? (
                <a className="hover:text-slate-900" href="#">
                  {item}
                </a>
              ) : (
                <span className="text-slate-900">{item}</span>
              )}
              {index < breadcrumb.length - 1 ? <span>/</span> : null}
            </React.Fragment>
          ))}
        </div>

        <OverviewSection />

        <div className="mt-6">
          <HeroHighlightsBar />
        </div>

        <div className="mt-8">
          <GallerySection />
        </div>

        <div className="mt-8">
          <AgentStrip />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-10">
            <section className="space-y-5">
              <SectionHeading
                eyebrow="Overview"
                title="Property details"
                subtitle="This layout is structured for direct implementation, with clear content blocks for overview, features, documents, map, similar stock and social proof."
              />
              <DetailsTabs />
            </section>

            <SimilarProperties />
            <NearbyProperties />
          </div>

          <div className="hidden lg:block">
            <StickyEnquiryCard />
          </div>
        </div>
      </div>
    </div>
  );
}
