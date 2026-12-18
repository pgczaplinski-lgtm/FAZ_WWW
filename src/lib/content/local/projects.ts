import type { Project } from "../types.ts";

export const wsbMeritoProject: Project = {
  slug: "uniwersytet-wsb-merito-w-gdansku-dostepny-dla-kazdego",
  title: "Uniwersytet WSB Merito w Gdańsku dostępny dla każdego",
  status: "active",
  funder: "FERS",
  period: "01.09.2024 – 28.02.2027",
  excerpt:
    "Projekt zwiększa dostępność edukacji wyższej dla osób ze szczególnymi potrzebami, w tym osób z niepełnosprawnościami.",
  facts: [
    { label: "Beneficjent", value: "Uniwersytet WSB Merito w Gdańsku" },
    { label: "Partner", value: "Fundacja Aktywności Zawodowej" },
    { label: "Program", value: "Fundusze Europejskie dla Rozwoju Społecznego 2021–2027 (FERS)" },
    { label: "Numer projektu", value: "FERS.03.01-IP.08-0071/24" },
    { label: "Wartość projektu", value: "2 061 195,60 zł" },
    { label: "Przyznane dofinansowanie", value: "1 999 359,60 zł" },
  ],
  body: [
    {
      type: "paragraph",
      text: "Projekt jest współfinansowany ze środków Europejskiego Funduszu Społecznego Plus w ramach programu Fundusze Europejskie dla Rozwoju Społecznego 2021–2027 i realizowany pod nadzorem Narodowego Centrum Badań i Rozwoju.",
    },
    { type: "heading", text: "Cel projektu" },
    {
      type: "paragraph",
      text: "Celem projektu jest zwiększenie dostępności Uniwersytetu WSB Merito w Gdańsku przez usuwanie barier w dostępie do edukacji wyższej dla osób ze szczególnymi potrzebami, w tym osób z niepełnosprawnościami. Działania obejmują wszystkie obszary funkcjonowania uczelni i są realizowane w ramach ścieżki START we współpracy z Fundacją Aktywności Zawodowej.",
    },
    { type: "heading", text: "Grupa docelowa" },
    {
      type: "paragraph",
      text: "Projekt obejmuje pracowników uczelni, którzy bezpośrednio lub pośrednio wspierają osoby ze szczególnymi potrzebami.",
    },
    {
      type: "list",
      items: [
        "Pracownicy Uczelnianego Centrum Dostępności – 2 osoby",
        "Doradca zawodowy uczelni – 1 osoba",
        "Kadra kierownicza – 40 osób",
        "Nauczyciele akademiccy – 26 osób",
        "Pozostali pracownicy uczelni – 65 osób",
      ],
    },
    { type: "heading", text: "Zakres oferowanego wsparcia" },
    {
      type: "list",
      ordered: true,
      items: [
        "Struktura organizacyjna – utworzenie Uczelnianego Centrum Dostępności w Gdańsku i Gdyni, opracowanie procedur i wdrożenie usług wspierających.",
        "Dostępność architektoniczna – strefy ciszy, strefy rodzica, pomieszczenia do zajęć online oraz doposażenie sal dydaktycznych i toalet.",
        "Dostępność informacyjno-komunikacyjna – wirtualny spacer i standardy komunikacji.",
        "Dostępność cyfrowa – technologie wspierające i dostosowanie biblioteki.",
        "Podnoszenie świadomości – szkolenia i konsultacje dla kadry kierowniczej, nauczycieli akademickich oraz pozostałych pracowników uczelni.",
      ],
    },
    { type: "heading", text: "Więcej informacji" },
    {
      type: "list",
      items: [
        "Opis projektu na portalu Europejskiego Funduszu Społecznego – https://www.efs.pl/oferta/uniwersytet-wsb-merito-w-gdansku-dostepny-dla-kazdego",
        "Uniwersyteckie Centrum Dostępności – https://www.merito.pl/gdansk/uniwersyteckie-centrum-dostepnosci",
        "Informacja prasowa o Centrum Dostępności – https://www.centrumprasowe.merito.pl/410055-uniwersyteckie-centrum-dostepnosci",
        "Lista projektów wybranych do dofinansowania przez NCBR – https://www.gov.pl/attachment/d1e04261-9e9e-43c8-8eb1-73d69b483ed2",
      ],
    },
  ],
};

export const projects: Project[] = [
  {
    slug: "inspiratorium-zawodowe",
    title: "Inspiratorium Zawodowe",
    image: "/images/projects/inspiratorium-zawodowe.png",
    status: "active",
    funder: "PFRON",
    region: "Województwo pomorskie i śląskie",
    period: "01.04.2024 – 31.03.2027",
    excerpt:
      "Trzyletni projekt finansowany przez PFRON. Wspiera 480 osób z niepełnosprawnościami w województwach pomorskim i śląskim. Celem jest zatrudnienie 60 uczestników rocznie.",
    facts: [
      { label: "Okres realizacji", value: "01.04.2024 – 31.03.2027" },
      { label: "Finansowanie", value: "PFRON" },
      { label: "Zasięg", value: "Województwo pomorskie i śląskie" },
      { label: "Liczba uczestników", value: "480 osób z niepełnosprawnościami" },
      { label: "Cel zatrudnieniowy", value: "60 uczestników rocznie" },
      { label: "Staże i szkolenia", value: "72 osoby odbędą staże bądź szkolenia" },
    ],
    body: [
      {
        type: "paragraph",
        text: "Założenia projektu Inspiratorium Zawodowe to trzyletni projekt Fundacji Aktywności Zawodowej, finansowany przez PFRON. Wspiera 480 osób z niepełnosprawnościami w województwach pomorskim i śląskim, od 01.04.2024 do 31.03.2027.",
      },
      {
        type: "paragraph",
        text: "Celem jest zatrudnienie 60 uczestników rocznie. Wszyscy uczestnicy nabędą umiejętności poruszania się na rynku pracy, a 72 osoby odbędą staże bądź szkolenia. Do projektu obowiązuje rekrutacja ciągła.",
      },
    ],
  },
  {
    slug: "inspiratorium-kariery-iii",
    title: "Inspiratorium Kariery III",
    image: "/images/projects/inspiratorium-kariery-iii.png",
    status: "active",
    funder: "PFRON",
    region: "Cała Polska",
    period: "01.01.2025 – 31.09.2027",
    excerpt:
      "Trzyletni projekt aktywizacji zawodowej osób wymagających intensywnego wsparcia trenera pracy. Współfinansowany ze środków PFRON.",
    facts: [
      { label: "Okres realizacji", value: "01.01.2025 – 31.09.2027" },
      { label: "Finansowanie", value: "PFRON" },
      { label: "Całkowita wartość projektu", value: "2 337 340,48 PLN" },
    ],
    body: [
      {
        type: "paragraph",
        text: "Założenia projektu Inspiratorium Kariery III to trzyletni projekt Fundacji Aktywności Zawodowej, realizowany w okresie od 01.01.2025 do 31.09.2027.",
      },
      {
        type: "paragraph",
        text: "Celem działań jest aktywizacja zawodowa osób wymagających intensywnego wsparcia trenera pracy w celu znalezienia i utrzymania zatrudnienia. Projekt jest współfinansowany ze środków PFRON.",
      },
    ],
  },
  {
    slug: "inspiratorium-wspolpracy",
    title: "Inspiratorium Współpracy",
    image: "/images/projects/inspiratorium-wspolpracy.png",
    status: "active",
    region: "Cała Polska",
    period: "01.03.2026 – 28.02.2029",
    excerpt:
      "Trzyletni projekt, którego celem jest zatrudnienie co najmniej 55 uczestników. 48 osób odbędzie staż zawodowy. Obowiązuje rekrutacja ciągła.",
    facts: [
      { label: "Okres realizacji", value: "01.03.2026 – 28.02.2029" },
      { label: "Cel zatrudnieniowy", value: "co najmniej 55 uczestników" },
      { label: "Staże zawodowe", value: "48 osób" },
      { label: "Całkowita wartość projektu", value: "4 195 797,60 PLN" },
    ],
    body: [
      {
        type: "paragraph",
        text: "Założenia projektu Inspiratorium Współpracy to trzyletni projekt Fundacji Aktywności Zawodowej, realizowany w okresie od 01.03.2026 do 28.02.2029.",
      },
      {
        type: "paragraph",
        text: "Celem jest zatrudnienie co najmniej 55 uczestników. Wszyscy uczestnicy nabędą umiejętności poruszania się na rynku pracy, a 48 osób odbędzie staż zawodowy. Do projektu obowiązuje rekrutacja ciągła.",
      },
    ],
  },
  {
    slug: "wtz-w-dobrych-rekach",
    title: "WTZ w dobrych rękach",
    image: "/images/projects/wtz-w-dobrych-rekach.png",
    status: "active",
    funder: "PFRON",
    region: "Cała Polska",
    period: "01.01.2026 – 31.01.2027",
    excerpt:
      "Cykl szkoleń, kursów i warsztatów dla kadry warsztatów terapii zajęciowej. Zakładany rezultat: 192 osoby, które ukończą program szkolenia.",
    facts: [
      { label: "Okres realizacji", value: "1 stycznia 2026 – 31 stycznia 2027" },
      { label: "Rezultat", value: "192 osoby ukończą program szkolenia" },
      { label: "Całkowita wartość projektu", value: "294 520,80 zł" },
      { label: "Dofinansowanie z PFRON", value: "189 114,00 zł" },
      { label: "Wkład własny FAZ", value: "105 406,80 zł" },
    ],
    body: [
      {
        type: "paragraph",
        text: "WTZ w dobrych rękach to projekt, który obejmuje organizowanie i prowadzenie szkoleń, kursów i warsztatów dla osób bezpośrednio zaangażowanych w proces rehabilitacji zawodowej lub społecznej osób z niepełnosprawnościami, w szczególności kadry, opiekunów, członków rodzin i wolontariuszy.",
      },
      {
        type: "paragraph",
        text: "Celem projektu jest podnoszenie kompetencji otoczenia osób z niepełnosprawnościami, wzmacnianie ich integracji w środowisku lokalnym, zwiększanie aktywności życiowej, zaradności osobistej i niezależności ekonomicznej uczestników WTZ oraz poprawa jakości pracy z osobami z niepełnosprawnościami.",
      },
      { type: "heading", text: "Co zostanie zrealizowane?" },
      {
        type: "paragraph",
        text: "Trzon projektu stanowi cykl 12 dwudniowych szkoleń dla kadry WTZ. W szkoleniach weźmie udział łącznie około 192 uczestników z całej Polski. Każda grupa będzie miała kameralny charakter, co umożliwi pracę warsztatową, analizę realnych przypadków oraz wymianę doświadczeń między placówkami.",
      },
      { type: "heading", text: "Konferencja podsumowująca" },
      {
        type: "paragraph",
        text: "Zwieńczeniem projektu będzie ogólnopolska konferencja „WTZ w dobrych rękach”, planowana jako wydarzenie hybrydowe. Będzie okazją do zaprezentowania rezultatów projektu, omówienia dobrych praktyk oraz dyskusji o przyszłości WTZ.",
      },
    ],
  },
  {
    slug: "dyrektywa-eaa-przystepnie-o-dostepnosci-cyfrowej",
    title: "Dyrektywa EAA – przystępnie o dostępności cyfrowej",
    image: "/images/projects/dyrektywa-eaa-przystepnie-o-dostepnosci-cyfrowej.jpg",
    status: "active",
    region: "Cała Polska",
    excerpt:
      "Wsparcie szkoleniowo-doradcze z zakresu dostępności, ukierunkowane na wymogi prawne wynikające z transpozycji Dyrektywy EAA do prawa krajowego.",
    facts: [
      { label: "Wsparcie", value: "1300 pracowników/czek objętych wsparciem" },
      { label: "Zakres", value: "Szkolenia i doradztwo z dostępności cyfrowej" },
    ],
    body: [
      {
        type: "paragraph",
        text: "Celem projektu jest zwiększenie dostosowania pracownic i pracowników przedsiębiorstw do zmian, poprzez wsparcie szkoleniowo-doradcze z zakresu dostępności, z ukierunkowaniem na wymogi prawne wynikające z transpozycji Dyrektywy EAA do prawa krajowego.",
      },
      { type: "heading", text: "Rezultaty projektu" },
      {
        type: "list",
        items: [
          "Liczba pracowników/czek objętych wsparciem – 1300",
          "Liczba pracowników/czek z przedsiębiorstw objętych stosowaniem ustawy, którzy zostali objęci wsparciem",
        ],
      },
    ],
  },
  {
    slug: "dostep-do-wiedzy-kluczem-do-zwiekszenia-dostepnosci-edycja-iii",
    title: "Dostęp do wiedzy kluczem do zwiększenia Dostępności – edycja III",
    image: "/images/projects/dostep-do-wiedzy-kluczem-do-zwiekszenia-dostepnosci-edycja-iii.jpg",
    status: "active",
    region: "Cała Polska",
    excerpt:
      "Poszerzenie kwalifikacji z zakresu dostępności, w tym zasad uniwersalnego projektowania: szkolenia i indywidualne doradztwo poszkoleniowe.",
    facts: [
      { label: "Zakres", value: "Szkolenia z dostępności i uniwersalnego projektowania" },
      { label: "Wsparcie dodatkowe", value: "Indywidualne doradztwo poszkoleniowe" },
    ],
    body: [
      {
        type: "paragraph",
        text: "Celem projektu jest poszerzenie kwalifikacji z zakresu dostępności, w tym zasad uniwersalnego projektowania.",
      },
      { type: "heading", text: "W ramach projektu oferujemy" },
      {
        type: "list",
        items: [
          "Szkolenie z dostępności, w tym zasad uniwersalnego projektowania (część ogólna)",
          "Szkolenie dotyczące możliwości komercjalizacji rozwiązań z zakresu stosowania uniwersalnego projektowania (część specjalistyczna)",
          "Indywidualne doradztwo poszkoleniowe z dostępności – jeśli wynika z potrzeb uczestników/czek",
        ],
      },
    ],
  },
  wsbMeritoProject,
  // ---- Zrealizowane (finished) ----
  {
    slug: "inspiratorium-aktywnosci-zawodowej-plus",
    title: "Inspiratorium Aktywności Zawodowej +",
    image: "/images/projects/inspiratorium-aktywnosci-zawodowej-plus.jpg",
    status: "finished",
    region: "Województwo pomorskie i śląskie",
    excerpt: "Kompleksowy projekt aktywizacji zawodowej osób z niepełnosprawnościami.",
    facts: [{ label: "Zasięg", value: "Województwo pomorskie i śląskie" }],
    body: [
      {
        type: "paragraph",
        text: "Projekt aktywizacji zawodowej osób z niepełnosprawnościami realizowany w województwie pomorskim i śląskim.",
      },
    ],
  },
  {
    slug: "inspiratorium-kariery-ii",
    title: "Inspiratorium Kariery II",
    image: "/images/projects/inspiratorium-kariery-ii.jpg",
    status: "finished",
    region: "Cała Polska",
    excerpt:
      "Projekt skierowany do absolwentów i studentów ostatnich lat z niepełnosprawnościami z całej Polski.",
    facts: [{ label: "Zasięg", value: "Cała Polska" }],
    body: [
      {
        type: "paragraph",
        text: "Projekt skierowany do osób z niepełnosprawnościami będących na ostatnim roku studiów lub absolwentów z całej Polski.",
      },
    ],
  },
  {
    slug: "inspiratorium-aktywnosci-zawodowej",
    title: "Inspiratorium Aktywności Zawodowej",
    image: "/images/projects/inspiratorium-aktywnosci-zawodowej.jpg",
    status: "finished",
    region: "Cała Polska",
    excerpt: "Projekt aktywizacji zawodowej osób z niepełnosprawnościami.",
    facts: [{ label: "Zasięg", value: "Cała Polska" }],
    body: [{ type: "paragraph", text: "Projekt aktywizacji zawodowej osób z niepełnosprawnościami." }],
  },
  {
    slug: "latarnik-2023",
    title: "Latarnik 2023",
    image: "/images/projects/latarnik-2023.jpg",
    status: "finished",
    region: "Cała Polska",
    excerpt: "Projekt wspierający aktywizację zawodową i społeczną.",
    facts: [{ label: "Zasięg", value: "Cała Polska" }],
    body: [{ type: "paragraph", text: "Projekt wspierający aktywizację zawodową i społeczną." }],
  },
  {
    slug: "inspiratorium-kariery",
    title: "Inspiratorium Kariery",
    image: "/images/projects/inspiratorium-kariery.jpg",
    status: "finished",
    region: "Województwo pomorskie",
    excerpt: "Projekt aktywizacji zawodowej realizowany w województwie pomorskim.",
    facts: [{ label: "Zasięg", value: "Województwo pomorskie" }],
    body: [{ type: "paragraph", text: "Projekt aktywizacji zawodowej realizowany w województwie pomorskim." }],
  },
  {
    slug: "latarnik-2022",
    title: "Latarnik 2022",
    image: "/images/projects/latarnik-2022.jpg",
    status: "finished",
    region: "Cała Polska",
    excerpt: "Projekt wspierający aktywizację zawodową i społeczną.",
    facts: [{ label: "Zasięg", value: "Cała Polska" }],
    body: [{ type: "paragraph", text: "Projekt wspierający aktywizację zawodową i społeczną." }],
  },
  {
    slug: "reintegrator-zawodowy-2021",
    title: "Reintegrator Zawodowy 2021",
    image: "/images/projects/reintegrator-zawodowy-2021.jpg",
    status: "finished",
    region: "Cała Polska",
    excerpt: "Projekt reintegracji zawodowej osób z niepełnosprawnościami.",
    facts: [{ label: "Zasięg", value: "Cała Polska" }],
    body: [{ type: "paragraph", text: "Projekt reintegracji zawodowej osób z niepełnosprawnościami." }],
  },
  {
    slug: "reintegrator-zawodowy-szkolenia-dla-kadry",
    title: "Reintegrator zawodowy – szkolenia dla kadry",
    image: "/images/projects/reintegrator-zawodowy-szkolenia-dla-kadry.jpg",
    status: "finished",
    region: "Cała Polska",
    excerpt: "Szkolenia dla kadry wspierającej reintegrację zawodową.",
    facts: [{ label: "Zasięg", value: "Cała Polska" }],
    body: [{ type: "paragraph", text: "Szkolenia dla kadry wspierającej reintegrację zawodową." }],
  },
  {
    slug: "przystan",
    title: "Przystań",
    image: "/images/projects/przystan.jpg",
    status: "finished",
    region: "Cała Polska",
    excerpt: "Projekt wsparcia osób z niepełnosprawnościami.",
    facts: [{ label: "Zasięg", value: "Cała Polska" }],
    body: [{ type: "paragraph", text: "Projekt wsparcia osób z niepełnosprawnościami." }],
  },
  {
    slug: "dlon-staze-dla-osob-niepelnosprawnych",
    title: "Dłoń – staże dla osób niepełnosprawnych",
    image: "/images/projects/dlon-staze-dla-osob-niepelnosprawnych.jpg",
    status: "finished",
    region: "Cała Polska",
    excerpt: "Program staży zawodowych dla osób z niepełnosprawnościami.",
    facts: [{ label: "Zasięg", value: "Cała Polska" }],
    body: [{ type: "paragraph", text: "Program staży zawodowych dla osób z niepełnosprawnościami." }],
  },
];
