// Compliance page content, migrated VERBATIM from Jekyll _i18n/{en,pl}/compliance.md.
// Region wording kept as source: "EU-hosted, within the EEA" / "hostowane w UE, w ramach EOG".
import type { Locale } from '../i18n/ui';

interface Section { heading: string; paras: string[]; table?: { cols: string[]; rows: string[][] }; list?: string[] }
interface ComplianceDoc {
  reviewed: string; intro: string;
  glanceTitle: string; glanceCols: string[]; glance: string[][]; caveat: string;
  sections: Section[];
  ctaTitle: string; ctaDesc: string; cta: string;
}

const en: ComplianceDoc = {
  reviewed: 'Last reviewed: 19 October 2026',
  intro: 'Three EU regimes touch connected devices, and which one binds you depends on what you do. If you operate a fleet in a covered sector, NIS2 applies to you. If you place products on the market, the Radio Equipment Directive and the Cyber Resilience Act apply to you. Some organisations are both. This page is split the same way, because the obligations are not interchangeable. It is a good-faith technical mapping, not legal advice.',
  glanceTitle: 'The regulations at a glance',
  glanceCols: ['Regulation', 'Who it binds', 'Status'],
  glance: [
    ['NIS2 — Directive (EU) 2022/2555', 'Operators of essential and important services', "In force. Poland's UKSC amendment applies from 3 April 2026"],
    ['RED cybersecurity delegated act (EU) 2022/30, Art. 3.3(d)(e)(f)', 'Manufacturers placing radio equipment on the EU market', 'Mandatory since 1 August 2025'],
    ['Cyber Resilience Act — Regulation (EU) 2024/2847', 'Manufacturers of products with digital elements', 'Article 14 reporting applies since 11 September 2026; full requirements from 11 December 2027'],
  ],
  caveat: 'One caveat worth knowing, because it is the detail most vendors omit: the harmonised standards EN 18031-1/-2/-3 were listed in the Official Journal with restrictions in January 2025. The "rationale" and "guidance" sections do not confer presumption of conformity, so the standards route is narrower than a bare citation of EN 18031 implies. Plan for that rather than discovering it at assessment.',
  sections: [
    {
      heading: 'If you operate a fleet — NIS2',
      paras: [
        'NIS2 places obligations on operators, not on software. If you run essential or important services in a covered sector, you are the entity the directive names, and only you can be compliant. No operating system can be "NIS2 compliant" on your behalf, and any vendor who tells you otherwise has not read the directive.',
        'What a platform can do is carry the weight of the technical measures NIS2 expects of you, and give you the evidence to show you have them. Below is Article 21(2) — the ten measures every covered entity must take — against what HurricaneOS delivers.',
        'We use three honest labels: <b>Provided</b> — the platform does this by default; you inherit it. <b>Supported</b> — the platform gives you the mechanism, but you must configure, operate or extend it. <b>Yours</b> — an organisational obligation the platform cannot discharge for you. We say so rather than pretend.',
      ],
      table: {
        cols: ['Art. 21(2) measure', 'HurricaneOS', 'What we actually do'],
        rows: [
          ['(a) Risk analysis and IS security policies', 'Yours', 'Your risk assessment and policy set. We supply the fleet inventory, OS version state and configuration baseline a device-layer risk analysis needs as input.'],
          ['(b) Incident handling', 'Supported', 'Health monitoring and automatic rollback on failed boot at the OS and hardware layer. Detection and first response for the device estate; your SOC owns the rest.'],
          ['(c) Business continuity, backup, DR, crisis management', 'Supported', 'A/B updates mean a failed update reverts without a site visit, and a unit can be factory-reset and re-provisioned cleanly without reflashing. Backup of your application data and your crisis plan are yours.'],
          ['(d) Supply-chain security', 'Supported', 'Every image you build is scanned for known vulnerabilities (CVEs), with findings per service by severity. You still assess us as your supplier.'],
          ['(e) Security in acquisition, development, maintenance; vulnerability handling', 'Provided', 'Monthly security updates, CVE backports against your specific board, verified OTA delivery, and a documented disclosure contact. The core of what the subscription buys.'],
          ['(f) Policies to assess effectiveness of risk-management measures', 'Supported', 'CVE scan results on every build, OS version and update history per device, and device health data in your dashboard. The assessment against your own policy is yours.'],
          ['(g) Basic cyber hygiene and security training', 'Yours', 'Staff training is an organisational duty. The platform reduces the surface: an immutable root filesystem means an operator cannot casually weaken a device.'],
          ['(h) Cryptography and, where appropriate, encryption', 'Supported', 'Device-to-cloud channels are encrypted and mutually authenticated (mutual TLS), using a device identity key held in a TPM 2.0. On the device, disk encryption is on by default, backed by a hardware security module.'],
          ['(i) HR security, access control, asset management', 'Supported', 'Console access per account and a complete, authoritative device asset register. HR security and your identity provider are yours.'],
          ['(j) Multi-factor authentication, secured communications', 'Supported', 'Mutually-authenticated, encrypted device-to-cloud channels (mutual TLS, hardware-backed device identity). Console sign-in uses individual accounts. MFA across your own workforce is yours.'],
        ],
      },
    },
    {
      heading: 'If you place products on the market — RED and CRA',
      paras: [
        'This is the shorter half deliberately. Our primary customer operates a fleet; if you are a manufacturer, the platform still carries real weight, but the conformity work is yours and we would rather scope it with you on a call than imply a mapping we have not done against your specific product.',
        '<b>What binds you, and when.</b> Since 1 August 2025, cybersecurity under RED Article 3.3(d)(e)(f) is mandatory for new wireless connected products placed on the EU market — without it you cannot CE-mark and sell. Under the CRA, Article 14 vulnerability and incident reporting has applied since 11 September 2026, and it reaches products already in the field, not only new ones. The full secure-by-design and lifecycle obligations arrive 11 December 2027.',
      ],
      list: [
        '<b>Network protection</b> — RED 3.3(d). Devices ship with no open management interface. Applications run isolated in containers, and the control plane accepts instructions only after mutual authentication.',
        '<b>Data and privacy protection</b> — RED 3.3(e). Device identity is a key generated and held in a TPM 2.0, and the identity is designed so it cannot be copied to another device, so traffic is tied to one specific genuine endpoint. Transport is authenticated and encrypted; per-application storage is isolated.',
        '<b>Protection against fraud</b> — RED 3.3(f). Each device holds its own identity key in a TPM 2.0 and the identity is designed so it cannot be copied to another device; the control plane accepts a device only after mutual authentication.',
        '<b>Secure by default</b> — CRA Annex I. The device starts in its hardened state, with an immutable base a compromised application cannot rewrite.',
        '<b>Updates across the product lifetime</b> — CRA vulnerability handling. Monthly OS security updates over the air to the whole fleet, with automatic recovery to a known-good state if an update fails.',
        '<b>Evidence for reporting</b> — CRA Article 14. CVE scan results on every build, and a record of deployments and of OS version and update history per device — what a 24-hour early warning and 72-hour notification require you to have on hand.',
      ],
    },
    {
      heading: 'Where we are your supplier, not your platform',
      paras: [
        'When you assess your supply chain, we are in it, and you are entitled to evidence rather than assurances. What we will give you:',
      ],
      list: [
        'our EU jurisdiction and hosting (EU-hosted, within the EEA) in writing;',
        'the CVE scan results for every image you build, per service and by severity;',
        'our vulnerability-disclosure and security-update cadence, contractually;',
        'notification timed so that if a vulnerability in the OS affects your fleet, you learn in time to meet your own deadlines — NIS2 Article 23 or CRA Article 14, both of which run on 24 hours then 72.',
      ],
    },
    {
      heading: 'What we will not claim',
      paras: ['Consistent with how we talk about security everywhere else on this site:'],
      list: [
        'We do not claim HurricaneOS "is compliant" with any of these regimes. Compliance attaches to you; the platform is a means to it.',
        'We do not claim the platform discharges your organisational measures — training, governance, your own risk assessment, management accountability.',
        'We do not claim immutability or hardware-backed device identity are distinctive. They are table stakes, and they are listed here because the regulations ask for them — not as differentiators.',
        'We do not claim detection of physical tampering as a platform property. Secure boot refuses to start a system that has been altered, and a TPM resists key extraction; neither is the same as detecting physical intrusion. Enclosure-level tamper response is available only on hardware we build ourselves, specified per project.',
      ],
    },
    {
      heading: 'Hardware requirement',
      paras: [
        'A hardware root of trust is not optional here. We require TPM 2.0 to certify a hardware profile — a board without it cannot provision securely, so we do not support it. That is what lets the claims above apply to every supported device rather than to a subset, and it is worth checking against your bill of materials early if you are bringing your own hardware.',
      ],
    },
  ],
  ctaTitle: 'Talk to us',
  ctaDesc: 'Tell us your sector, whether you operate or manufacture, and roughly how many gateways, and we will map these measures against your specific deployment. Your obligations under these regulations and their national transpositions are for you and your counsel to determine.',
  cta: 'Talk to us',
};

const pl: ComplianceDoc = {
  reviewed: 'Ostatni przegląd: 19 października 2026',
  intro: 'Urządzeń podłączonych do sieci dotyczą trzy unijne regulacje, a to, która wiąże Ciebie, zależy od Twojej roli. Jeśli jesteś operatorem floty w sektorze objętym przepisami, dotyczy Cię NIS2. Jeśli wprowadzasz produkty do obrotu, dotyczą Cię dyrektywa w sprawie urządzeń radiowych (RED) i Cyber Resilience Act. Niektóre organizacje pełnią obie role. Ta strona jest podzielona w ten sam sposób, bo tych obowiązków nie da się stosować zamiennie. To mapowanie techniczne sporządzone w dobrej wierze, a nie porada prawna.',
  glanceTitle: 'Regulacje w skrócie',
  glanceCols: ['Regulacja', 'Kogo wiąże', 'Status'],
  glance: [
    ['NIS2 — dyrektywa (UE) 2022/2555', 'Operatorzy usług kluczowych i ważnych', 'Obowiązuje. W Polsce nowelizacja ustawy o KSC obowiązuje od 3 kwietnia 2026'],
    ['Akt delegowany do RED (UE) 2022/30, art. 3 ust. 3 lit. d, e i f', 'Producenci wprowadzający urządzenia radiowe na rynek UE', 'Obowiązkowe od 1 sierpnia 2025'],
    ['Cyber Resilience Act — rozporządzenie (UE) 2024/2847', 'Producenci produktów z elementami cyfrowymi', 'Raportowanie z art. 14 obowiązuje od 11 września 2026; pełne wymogi od 11 grudnia 2027'],
  ],
  caveat: 'Jedno zastrzeżenie, o którym warto wiedzieć, bo większość dostawców je pomija: normy zharmonizowane EN 18031-1/-2/-3 zostały opublikowane w Dzienniku Urzędowym w styczniu 2025 z ograniczeniami. Sekcje „rationale” i „guidance” nie dają domniemania zgodności, więc ścieżka oparta na normach jest węższa, niż sugeruje samo powołanie się na EN 18031. Lepiej uwzględnić to w planie, niż dowiedzieć się o tym podczas oceny zgodności.',
  sections: [
    {
      heading: 'Jeśli jesteś operatorem floty — NIS2',
      paras: [
        'NIS2 nakłada obowiązki na operatorów, a nie na oprogramowanie. Jeśli świadczysz usługi kluczowe lub ważne w sektorze objętym dyrektywą, to Ciebie dyrektywa wskazuje jako podmiot zobowiązany i tylko Ty możesz spełnić jej wymagania. Żaden system operacyjny nie będzie „zgodny z NIS2” za Ciebie, a dostawca, który twierdzi inaczej, nie przeczytał dyrektywy.',
        'Platforma może natomiast wziąć na siebie ciężar środków technicznych, których NIS2 od Ciebie oczekuje, i dać Ci dowody, że je stosujesz. Poniżej zestawiamy artykuł 21 ust. 2, czyli dziesięć środków, które musi wdrożyć każdy podmiot objęty dyrektywą, z tym, co zapewnia HurricaneOS.',
        'Stosujemy trzy oznaczenia i trzymamy się ich uczciwie: <b>Zapewnione</b> — platforma robi to domyślnie, więc masz to od razu. <b>Wspierane</b> — platforma daje mechanizm, ale to Ty musisz go skonfigurować, obsługiwać lub rozbudować. <b>Po Twojej stronie</b> — obowiązek organizacyjny, którego platforma za Ciebie nie wypełni. Mówimy o tym wprost, zamiast udawać.',
      ],
      table: {
        cols: ['Środek z art. 21 ust. 2', 'HurricaneOS', 'Co faktycznie robimy'],
        rows: [
          ['(a) Polityka analizy ryzyka i bezpieczeństwa systemów informatycznych', 'Po Twojej stronie', 'Ocena ryzyka i zestaw polityk należą do Ciebie. Dostarczamy inwentaryzację floty, informację o wersjach systemu i bazową konfigurację, czyli dane wejściowe, których analiza ryzyka potrzebuje na poziomie urządzeń.'],
          ['(b) Obsługa incydentów', 'Wspierane', 'Monitorowanie stanu i automatyczne wycofanie po nieudanym rozruchu na poziomie systemu i sprzętu. To wykrywanie i pierwsza reakcja dla floty urządzeń; resztą zajmuje się Twój SOC.'],
          ['(c) Ciągłość działania, kopie zapasowe, odtwarzanie po awarii, zarządzanie kryzysowe', 'Wspierane', 'Dzięki aktualizacjom A/B nieudana aktualizacja cofa się sama, bez wizyty na miejscu, a urządzenie można przywrócić do stanu fabrycznego i skonfigurować od nowa bez ponownego wgrywania obrazu. Kopie zapasowe danych aplikacji i plan kryzysowy są po Twojej stronie.'],
          ['(d) Bezpieczeństwo łańcucha dostaw', 'Wspierane', 'Każdy obraz, który budujesz, jest skanowany pod kątem znanych podatności (CVE), z wynikami dla każdej usługi i według wagi. Nas nadal oceniasz jako swojego dostawcę.'],
          ['(e) Bezpieczeństwo przy nabywaniu, rozwoju i utrzymaniu systemów; postępowanie z podatnościami', 'Zapewnione', 'Comiesięczne aktualizacje bezpieczeństwa, backporty poprawek CVE dla Twojej konkretnej płyty, weryfikowane aktualizacje OTA i udokumentowany kontakt do zgłaszania podatności. To sedno tego, za co płacisz w subskrypcji.'],
          ['(f) Polityki i procedury oceny skuteczności środków zarządzania ryzykiem', 'Wspierane', 'Wyniki skanu CVE przy każdym buildzie, wersja systemu i historia aktualizacji każdego urządzenia oraz dane o stanie urządzeń w Twoim panelu. Ocena względem Twojej polityki jest po Twojej stronie.'],
          ['(g) Podstawowe praktyki cyberhigieny i szkolenia', 'Po Twojej stronie', 'Szkolenie personelu to obowiązek organizacyjny. Platforma zmniejsza powierzchnię ataku: niezmienny główny system plików sprawia, że operator nie osłabi przypadkiem zabezpieczeń urządzenia.'],
          ['(h) Kryptografia i, w stosownych przypadkach, szyfrowanie', 'Wspierane', 'Kanały między urządzeniem a chmurą są szyfrowane i wzajemnie uwierzytelniane (wzajemny TLS), a klucz tożsamości urządzenia jest przechowywany w TPM 2.0. Na urządzeniu szyfrowanie dysku jest domyślnie włączone i opiera się na sprzętowym module bezpieczeństwa.'],
          ['(i) Bezpieczeństwo zasobów ludzkich, kontrola dostępu, zarządzanie aktywami', 'Wspierane', 'Dostęp do konsoli na indywidualnych kontach oraz kompletny, wiarygodny rejestr urządzeń. Bezpieczeństwo zasobów ludzkich i Twój dostawca tożsamości są po Twojej stronie.'],
          ['(j) Uwierzytelnianie wieloskładnikowe, zabezpieczona komunikacja', 'Wspierane', 'Wzajemnie uwierzytelniane, szyfrowane kanały między urządzeniem a chmurą (wzajemny TLS, tożsamość urządzenia zakotwiczona w sprzęcie). Do konsoli każdy loguje się na własne konto. MFA w Twoim zespole jest po Twojej stronie.'],
        ],
      },
    },
    {
      heading: 'Jeśli wprowadzasz produkty do obrotu — RED i CRA',
      paras: [
        'Ta część jest celowo krótsza. Naszym głównym klientem jest operator floty. Jeśli jesteś producentem, platforma nadal realnie Ci pomaga, ale praca nad zgodnością jest po Twojej stronie. Wolimy ustalić jej zakres z Tobą w rozmowie, niż sugerować mapowanie, którego nie zrobiliśmy dla Twojego konkretnego produktu.',
        '<b>Co Cię wiąże i od kiedy.</b> Od 1 sierpnia 2025 wymagania cyberbezpieczeństwa z art. 3 ust. 3 lit. d, e i f dyrektywy RED są obowiązkowe dla nowych bezprzewodowych produktów podłączonych do sieci, które są wprowadzane na rynek UE. Bez ich spełnienia nie oznaczysz produktu znakiem CE i go nie sprzedasz. W ramach CRA zgłaszanie podatności i incydentów na podstawie artykułu 14 obowiązuje od 11 września 2026 i dotyczy także produktów, które już są w użyciu, a nie tylko nowych. Pełne obowiązki dotyczące bezpieczeństwa od etapu projektowania (secure by design) i całego cyklu życia zaczną obowiązywać 11 grudnia 2027.',
      ],
      list: [
        '<b>Ochrona sieci</b> — art. 3 ust. 3 lit. d RED. Urządzenia uruchamiają się bez otwartego interfejsu zarządzania. Aplikacje działają w odizolowanych kontenerach, a warstwa sterowania przyjmuje polecenia wyłącznie po wzajemnym uwierzytelnieniu.',
        '<b>Ochrona danych i prywatności</b> — art. 3 ust. 3 lit. e RED. Tożsamość urządzenia to klucz wygenerowany i przechowywany w TPM 2.0. Jest zaprojektowana tak, by nie dało się jej skopiować na inne urządzenie, więc ruch jest powiązany z jednym, konkretnym, rzeczywistym punktem końcowym. Transmisja jest uwierzytelniona i szyfrowana, a magazyn danych każdej aplikacji jest odizolowany.',
        '<b>Ochrona przed nadużyciami</b> — art. 3 ust. 3 lit. f RED. Każde urządzenie przechowuje własny klucz tożsamości w TPM 2.0, a tożsamość jest zaprojektowana tak, by nie dało się jej skopiować na inne urządzenie. Warstwa sterowania przyjmuje urządzenie dopiero po wzajemnym uwierzytelnieniu.',
        '<b>Bezpieczne ustawienia domyślne</b> — załącznik I do CRA. Urządzenie uruchamia się w stanie utwardzonym, z niezmiennym rdzeniem, którego przejęta aplikacja nie nadpisze.',
        '<b>Aktualizacje przez cały cykl życia</b> — postępowanie z podatnościami w CRA. Comiesięczne aktualizacje bezpieczeństwa systemu dostarczane zdalnie (OTA) na całą flotę, z automatycznym powrotem do ostatniej działającej wersji, gdy aktualizacja się nie powiedzie.',
        '<b>Dowody do raportowania</b> — artykuł 14 CRA. Wyniki skanu CVE przy każdym buildzie, historia wdrożeń oraz historia wersji systemu i aktualizacji każdego urządzenia, czyli to, czego potrzebujesz do wczesnego ostrzeżenia w ciągu 24 godzin i zgłoszenia w ciągu 72 godzin.',
      ],
    },
    {
      heading: 'Kiedy jesteśmy Twoim dostawcą, a nie Twoją platformą',
      paras: ['Gdy oceniasz swój łańcuch dostaw, jesteśmy jego częścią i masz prawo do dowodów, a nie zapewnień. Dostaniesz od nas:'],
      list: [
        'pisemne potwierdzenie naszej jurysdykcji i hostingu w UE (hostowane w UE, w ramach EOG);',
        'wyniki skanu CVE każdego obrazu, który budujesz, dla każdej usługi i według wagi;',
        'zapisany w umowie harmonogram ujawniania podatności i wydawania aktualizacji bezpieczeństwa;',
        'powiadomienie na tyle wcześnie, żeby w razie podatności w systemie, która dotyczy Twojej floty, dało się dotrzymać Twoich terminów z artykułu 23 NIS2 albo artykułu 14 CRA. Oba przewidują 24 godziny, a potem 72.',
      ],
    },
    {
      heading: 'Czego nie będziemy twierdzić',
      paras: ['Spójnie z tym, jak mówimy o bezpieczeństwie w pozostałych częściach serwisu:'],
      list: [
        'Nie twierdzimy, że HurricaneOS „jest zgodny” z którąkolwiek z tych regulacji. Zgodność osiągasz Ty; platforma jest środkiem do niej.',
        'Nie twierdzimy, że platforma zastąpi Twoje środki organizacyjne: szkolenia, ład organizacyjny, Twoją własną ocenę ryzyka czy odpowiedzialność zarządu.',
        'Nie twierdzimy, że niezmienność czy tożsamość urządzenia zakotwiczona w sprzęcie nas wyróżniają. To standard. Wymieniamy je tutaj dlatego, że wymagają ich regulacje.',
        'Nie twierdzimy, że wykrywanie fizycznej ingerencji jest cechą platformy. Bezpieczny rozruch nie uruchomi zmienionego systemu, a TPM utrudnia wydobycie klucza, ale żadne z nich nie jest wykrywaniem fizycznej ingerencji. Reakcja na ingerencję na poziomie obudowy jest dostępna tylko w sprzęcie, który budujemy sami, i ustalana osobno dla każdego projektu.',
      ],
    },
    {
      heading: 'Wymóg sprzętowy',
      paras: [
        'Sprzętowy korzeń zaufania nie jest tu opcją. Do certyfikacji profilu sprzętowego wymagamy TPM 2.0: płyta bez niego nie może bezpiecznie zarejestrować się w chmurze, więc jej nie wspieramy. Dzięki temu powyższe stwierdzenia dotyczą każdego wspieranego urządzenia, a nie tylko części z nich. Jeśli korzystasz z własnego sprzętu, warto sprawdzić to wcześnie w zestawieniu materiałowym (BOM).',
      ],
    },
  ],
  ctaTitle: 'Porozmawiajmy',
  ctaDesc: 'Podaj sektor, w którym działasz, napisz, czy jesteś operatorem, czy producentem, i ile mniej więcej masz bram, a przełożymy te środki na Twoje konkretne wdrożenie. Swoje obowiązki wynikające z tych regulacji i ich krajowych transpozycji ustalasz Ty ze swoimi prawnikami.',
  cta: 'Porozmawiajmy',
};

export const complianceContent: Record<Locale, ComplianceDoc> = { en, pl };
