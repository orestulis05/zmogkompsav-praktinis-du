export type ModuleItem = {
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  category: "Track Focus" | "Road-Legal" | "Collector";
  outcome: string;
  metric: string;
  bullets: string[];
  highlights: Array<{
    label: string;
    value: string;
  }>;
};

export const moduleCards: ModuleItem[] = [
  {
    slug: "porsche-911-gt3-rs",
    name: "Porsche 911 GT3 RS",
    shortDescription: "Porsche GT3 modelis trasai.",
    longDescription:
      "Tai vienas žinomiausių GT3 modelių. Tinka žmonėms, kuriems svarbi trasa, tikslus valdymas ir aerodinamika.",
    category: "Track Focus",
    outcome: "Tikslus ir aštrus valdymas",
    metric: "525 hp",
    bullets: [
      "Labai geras valdymas trasoje.",
      "Agresyvi aerodinamika.",
      "Tinka rato laikui gerinti.",
    ],
    highlights: [
      { label: "0-100 km/h", value: "3.2 s" },
      { label: "Top speed", value: "296 km/h" },
      { label: "Type", value: "Track Focus" },
    ],
  },
  {
    slug: "mercedes-amg-gt3-evo",
    name: "Mercedes-AMG GT3 Evo",
    shortDescription: "Didelis ir garsus GT3 modelis su V8.",
    longDescription:
      "Šis modelis išsiskiria V8 garsu bei stabilumu. Geras variantas tiems, kas mėgsta agresyvesnį pojūtį.",
    category: "Road-Legal",
    outcome: "Stabilumas ir garsas",
    metric: "6.3L V8",
    bullets: [
      "Ryškus V8 garsas.",
      "Manevringas dideliu greičiu.",
      "Tinka ilgesnėms kelionėms/sesijoms.",
    ],
    highlights: [
      { label: "Engine", value: "NA V8" },
      { label: "Use case", value: "Endurance" },
      { label: "Type", value: "Road-Legal" },
    ],
  },
  {
    slug: "ferrari-296-gt3",
    name: "Ferrari 296 GT3",
    shortDescription: "Modernus GT3 modelis su stipriu Ferrari įvaizdžiu.",
    longDescription:
      "Šis modelis labiau traukia tuos, kuriems svarbus markės vardas, modernesnis dizainas ir išskirtinumas.",
    category: "Collector",
    outcome: "Stilius ir 'charakteris'",
    metric: "Twin-turbo V6",
    bullets: [
      "Ryškus dizainas.",
      "Moderni platforma.",
      "Tinka kolekcijai.",
    ],
    highlights: [
      { label: "Layout", value: "Mid-engine" },
      { label: "Appeal", value: "Collector" },
      { label: "Type", value: "Premium" },
    ],
  },
];

export function getModuleBySlug(slug: string) {
  return moduleCards.find((item) => item.slug === slug);
}
