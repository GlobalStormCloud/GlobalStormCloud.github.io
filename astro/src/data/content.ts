// Structured site content, migrated VERBATIM from the Jekyll _i18n/en.yml + pl.yml.
// Pricing numbers here are the source of truth for every figure on the site.
// Region wording is "EU-hosted (within the EEA)" / "hostowane w UE (w ramach EOG)" — no AWS region.
import type { Locale } from '../i18n/ui';
import { company } from './company';

export interface Content {
  hero: { eyebrow: string; title: string; titleAccent: string; desc: string; cta: string; secondary: string; note: string[] };
  trust: { partnerLabel: string; partnerName: string; items: string[] };
  platform: { eyebrow: string; title: string; desc: string; note: string; items: { label: string; title: string; desc: string; points?: string[]; tail?: string }[] };
  architecture: {
    title: string; desc: string;
    nodes: { label: string; sub: string; tag: string; state?: 'active' | 'staging' }[];
    notes: { term: string; text: string }[];
  };
  pipeline: { eyebrow: string; title: string; desc: string; steps: { label: string; title: string; desc: string; meta: string }[] };
  console: { eyebrow: string; title: string; desc: string; path: string; badge: string; stats: { label: string; value: string }[]; columns: string[]; rows: { id: string; version: string; bank: string; state: string; label: string; seen: string }[]; foot: string };
  deploy: { title: string; desc: string; items: { label: string; title: string; desc: string }[]; note: string; teaser: string };
  ownBuild: { title: string; desc: string; listLabel: string; items: { title: string; desc: string }[]; closing: string };
  compare: { eyebrow: string; title: string; desc: string; scrollHint: string; columns: string[]; rows: { axis: string; cells: { mark: 'yes' | 'no'; text: string }[] }[]; note: string };
  field: { eyebrow: string; title: string; narrative: string[]; spec: { label: string; value: string }[] };
  hardware: { eyebrow: string; title: string; desc: string; routes: { label: string; title: string; desc: string; examples: string }[]; onboarding: { title: string; requirementsLabel: string; requirements: string; startLabel: string; start: string; note: string } };
  pricing: PricingContent;
  faq: { eyebrow: string; title: string; desc: string; items: { q: string; a: string }[] };
  team: { eyebrow: string; title: string; desc: string; facts: { label: string; value: string }[]; people: { name: string; role: string; bio: string; linkedin: string }[] };
  contact: { eyebrow: string; title: string; desc: string; name: string; email: string; company: string; interest: string; interestOptions: string[]; message: string; submit: string; privacyNote: string; privacyNoteLink: string; success: string };
  registry: { title: string; rows: { label: string; value: string }[] };
  footer: { place: string; krsLabel: string; detailsLabel: string; desc: string; colPlatform: string; colCompany: string; colConnect: string; privacy: string; euHosted: string };
  compliance: { eyebrow: string; title: string; desc: string; cta: string };
  teasers: {
    architecture: { title: string; link: string };
    field: { eyebrow: string; title: string; caption: string; link: string };
    pricing: { eyebrow: string; title: string; desc: string; link: string };
    closing: { eyebrow: string; title: string; desc: string };
  };
}

interface PricingContent {
  eyebrow: string; title: string; desc: string; terms: string;
  trialName: string; trialPrice: string; trialUnit: string; trialDesc: string; startHere: string; trialCta: string;
  paidTrialName: string; paidTrialPrice: string; paidTrialUnit: string; paidTrialDesc: string; paidTrialLines: { label: string; value: string }[];
  tiersTitle: string; tiersNote: string;
  colTier: string; colDevices: string; colOwn: string; colOurs: string;
  profiles: { name: string; note: string; rows: { tier: string; devices: string; own: string; ours: string }[]; minLabel: string; minValue: string }[];
  minimumNote: string; calloutNote: string;
  bringupTitle: string; bringup: { label: string; price: string }[]; bringupNote: string;
  sameTitle: string; same: string[];
  addonsTitle: string; addons: { label: string; price: string }[];
  examplesTitle: string; examplesNote: string; colProfile: string; colBasis: string;
  examples: { profile: string; devices: string; own: string; ours: string; basis: string }[];
  examplesFoot: string;
  annualPrepay: string; volumeContact: string; fineprint: string; ctaTitle: string; ctaNote: string; cta: string;
}

const en: Content = {
  hero: {
    eyebrow: 'Edge Operating System · EU-hosted (within the EEA) · NIS2 / RED / CRA mapping published',
    title: 'Deploy code to edge hardware.',
    titleAccent: 'We handle the rest.',
    desc: 'HurricaneOS is a fully managed, immutable edge platform for x86 and ARM fleets. We run the OS — patching, rollouts, CVE response — so your team ships application code and you do not have to hire embedded-Linux engineers.',
    cta: 'Book a Demo',
    secondary: 'View Pricing',
    note: ['Survives power loss', 'Zero-touch OS updates', 'x86 · ARM · UEFI'],
  },
  trust: {
    partnerLabel: 'Industrial engagements with',
    partnerName: 'PwC',
    items: ['In service at sea since June 2026 — STS Kapitan Głowacki', 'EU vendor · EU-hosted (within the EEA) · NIS2, RED and CRA mapping published', 'x86 · ARM · UEFI'],
  },
  platform: {
    eyebrow: 'The Platform',
    title: 'An operating system built for unattended hardware',
    desc: 'HurricaneOS eliminates the complexity between your code and your edge fleet. Push containers, not kernel patches.',
    note: 'Separately: for teams who need more than running their own code at the edge, we also take on data collection and processing engagements. That is a distinct offering, contracted on its own — it is not part of the OS subscription. For machine monitoring there is Neritic AI, our own product, which runs with HurricaneOS.',
    items: [
      { label: 'Survival', title: 'Built so an unclean shutdown has nothing to corrupt', desc: 'The system volume is mounted read-only, so an unclean shutdown has nothing to damage. Updates write to the idle slot and switch only after a health probe passes; if it fails, the bootloader returns to the slot that was working. No operator, no site visit.' },
      { label: 'Security', title: 'Hardware-backed identity, locked down by default', desc: 'Every device holds its own identity key in a TPM 2.0 — which we require to certify any hardware profile — and the identity is designed so it cannot be copied to another device.', points: ['Secure boot and disk encryption are on by default, backed by the TPM 2.0.', 'Device and cloud authenticate each other with mutual TLS.', 'The firewall denies by default, and applications run isolated in containers.', 'Communication ports and other I/O interfaces stay closed until they are explicitly approved. A USB key the device does not expect is neither mounted nor recognised.'], tail: 'Hardware identity, mutual TLS and a deny-by-default firewall are table stakes for edge Linux, and we treat them that way. Where all of this matters is that it maps directly onto RED Article 3.3 and the Cyber Resilience Act essential requirements, set out on the compliance page.' },
      { label: 'Managed', title: 'We run the platform. You write the application.', desc: 'OS patching, updates, health monitoring and failure response are ours, not work we hand to your team. Your team pushes code to a repository; every build is CVE-scanned and stored in your own private registry — never public — and you choose which build goes to the fleet. Most comparable platforms maintain their OS but leave you to operate it — which means hiring someone who knows embedded Linux, or discovering you needed one.' },
      { label: 'Sovereignty', title: 'An EU vendor, for buyers who have to care', desc: 'The OS, the control plane and the engineering are ours — built and operated from Poland, hosted within the EEA. For defence, critical infrastructure and NIS2-scoped operators, the jurisdiction of the vendor maintaining your boot chain is a procurement question — and every comparable platform we evaluated answers it from outside the EU. EU rules have teeth now: cybersecurity has been mandatory for new wireless connected products since August 2025, and Cyber Resilience Act reporting since September 2026.' },
    ],
  },
  architecture: {
    title: "What's actually on the device",
    desc: 'Four partitions, one of them writable. The system volume is mounted read-only, so a power cut has nothing in the operating system to corrupt.',
    nodes: [
      { label: 'Cloud control plane', sub: 'fleet state · builds · deployments', tag: 'mTLS' },
      { label: 'OS slot A — read-only system volume', sub: 'currently booted', tag: 'active', state: 'active' },
      { label: 'OS slot B — receives the next image', sub: 'verified before switch', tag: 'standby', state: 'staging' },
      { label: 'Data partition', sub: 'the only writable volume', tag: 'rw' },
      { label: 'Hardware root of trust', sub: 'hardware-backed device identity', tag: 'TPM 2.0' },
    ],
    notes: [
      { term: 'Why two slots.', text: 'An update never touches the running system. It is written to the idle slot, verified, then booted. If the health probe fails, the bootloader falls back to the slot that was working.' },
      { term: 'Why read-only.', text: 'Field failures in unattended hardware are dominated by filesystem corruption after unclean shutdowns. Removing write access to the system volume removes the class of failure.' },
      { term: 'Why keys in hardware.', text: 'The device generates its identity key inside the TPM 2.0 chip and the key never leaves it, so the identity is designed not to be copied to another device.' },
    ],
  },
  pipeline: {
    eyebrow: 'Developer Experience',
    title: 'From commit to edge in one pipeline',
    desc: 'Your team pushes code. The platform builds it, scans it, and delivers it to your fleet — the Git workflow they already know.',
    steps: [
      { label: 'Push', title: 'Commit to Git', desc: 'Push to the branch you connected. Standard Git, no custom tooling — the build starts on its own.', meta: 'git push' },
      { label: 'Build', title: 'Multi-arch image', desc: 'Each service builds into a container image for Intel and ARM at once, stored in your own private registry — never public.', meta: 'intel + arm' },
      { label: 'Scan', title: 'CVE scan before it ships', desc: 'Every image is scanned for known vulnerabilities, with findings per service by severity and a link to each advisory. Caught at build time, not after an incident.', meta: 'per-build' },
      { label: 'Deploy', title: 'You choose the build', desc: 'Deployment is manual and deliberate — a new build never auto-ships. Pick a known-good build and roll it to one device or the whole fleet in one action.', meta: 'manual · reversible' },
      { label: 'Run', title: 'Devices converge', desc: 'Each device pulls the image for its own CPU, runs it in an isolated container, and streams health back. The previous OS slot stays for rollback.', meta: 'atomic · rollback' },
    ],
  },
  console: {
    eyebrow: 'Control Plane',
    title: 'Every device, every version, one view',
    desc: 'Fleet state is authoritative in the control plane and reconciled by the device. See every device\'s health, OS version and running containers, deploy a chosen build to one device or the whole fleet in a single action, and redeploy a known-good build to roll back — without sending anyone to site.',
    path: 'fleet / profiles / partner-industrial-pc',
    badge: '1284 devices',
    stats: [
      { label: 'On target version', value: '1276' },
      { label: 'Updating', value: '6' },
      { label: 'Rolled back', value: '2' },
      { label: 'Unreachable', value: '0' },
    ],
    columns: ['Device', 'OS version', 'Boot slot', 'State', 'Last seen'],
    rows: [
      { id: 'gs-3f9a21c4', version: '2.4.1', bank: 'A', state: 'ok', label: 'healthy', seen: '12s ago' },
      { id: 'gs-8b7e04d1', version: '2.4.1', bank: 'A', state: 'ok', label: 'healthy', seen: '34s ago' },
      { id: 'gs-1c55ba90', version: '2.4.1', bank: 'B', state: 'warn', label: 'updating', seen: '8s ago' },
      { id: 'gs-d024e7f6', version: '2.4.1', bank: 'A', state: 'ok', label: 'healthy', seen: '2m ago' },
      { id: 'gs-47ab9e02', version: '2.3.8', bank: 'A', state: 'info', label: 'rolled back', seen: '1m ago' },
    ],
    foot: 'Illustration of a fleet view, not a product screenshot. Device identifiers and figures are illustrative.',
  },
  deploy: {
    title: 'Managed from our cloud, on your premises, or fully offline',
    desc: 'The managed cloud is where most fleets start. Where the network is closed or the keys have to be yours, the same platform runs on your terms.',
    items: [
      { label: 'Your keys', title: 'Your own root of trust', desc: 'The OS and your applications are signed with your own certificate authority. The OS boots only on hardware that carries your certificate, and your applications run only on your OS — locked to specific devices if you need it.' },
      { label: 'Your infrastructure', title: 'On-premises control plane', desc: 'Run the control plane and the private registry on infrastructure you provide, instead of our cloud.' },
      { label: 'No link', title: 'Offline updates', desc: 'Build an update package, put it on an encrypted USB key and insert it. The device checks the signature, then updates its applications or the whole OS. No cloud involved.' },
      { label: 'No disk', title: 'Secure swap', desc: 'For diskless devices: a minimal system boots securely, fetches the full image over an encrypted link and runs it from memory. Nothing is stored on the device, and after an unexpected restart the control plane can refuse the image and raise an alarm. It needs a reachable network at every start.' },
    ],
    note: 'Each of these is agreed and set up per project.',
    teaser: 'Closed network, or keys that have to be yours? See the deployment options →',
  },
  ownBuild: {
    title: 'The whole edge platform, not just an operating system',
    desc: 'Building a Linux image is the easy part. Keeping a fleet built, patched and updated for years is the work. We run that for you.',
    listLabel: 'If you build it yourself, you also have to own',
    items: [
      { title: 'Updates that cannot brick a device', desc: 'Each update is written to the idle slot and booted only after a health probe passes. If it fails, the device returns to the slot that was working.' },
      { title: 'Kernel and drivers for each board', desc: 'We build and certify the image for your board, x86-64 or supported ARM, and maintain it from there.' },
      { title: 'A build, scan and release pipeline', desc: 'Your team pushes to Git. Every build is made for Intel and ARM and scanned for known vulnerabilities.' },
      { title: 'Hosting for every image and build', desc: 'Every build is stored in your own private registry, never public. You pick the one to ship.' },
      { title: 'A view of every fielded device', desc: 'Health, OS version and running containers for every device, and a known-good build to roll back to.' },
    ],
    closing: 'HurricaneOS is the image and this whole list.',
  },
  compare: {
    eyebrow: 'Alternatives',
    title: "How we differ from the platforms you're also evaluating",
    desc: 'The capable edge-Linux platforms are all good at this. We are not going to pretend otherwise, or claim security features every one of them has. Here is where the choice actually turns.',
    scrollHint: 'Scroll the table sideways to see every column →',
    columns: ['HurricaneOS', 'Snap-based OS', 'Container-fleet platform', 'Module-vendor OS'],
    rows: [
      { axis: 'Immutable system volume', cells: [{ mark: 'yes', text: 'Read-only by design' }, { mark: 'yes', text: 'Snap-based' }, { mark: 'yes', text: 'Read-only' }, { mark: 'yes', text: 'OSTree-based' }] },
      { axis: 'Automatic rollback on a failed update', cells: [{ mark: 'yes', text: 'Bootloader-level, no operator' }, { mark: 'yes', text: 'Kernel and base revert after a failed boot' }, { mark: 'yes', text: 'Host OS updates' }, { mark: 'yes', text: 'OSTree rollback' }] },
      { axis: 'Runs on hardware you already ship', cells: [{ mark: 'yes', text: 'x86-64 or supported ARM boards with TPM 2.0 — image built and certified per board' }, { mark: 'yes', text: 'Certified boards; enablement fee otherwise' }, { mark: 'yes', text: 'Supported device-type list' }, { mark: 'no', text: "Built around the vendor's own modules" }] },
      { axis: 'Who operates the fleet day to day', cells: [{ mark: 'yes', text: 'We do — patching, rollouts, monitoring, response' }, { mark: 'no', text: 'You do, in your own store and tooling' }, { mark: 'no', text: 'You do, in their dashboard' }, { mark: 'no', text: 'You do, in their cloud' }] },
      { axis: 'Vendor jurisdiction', cells: [{ mark: 'yes', text: 'Poland — EU' }, { mark: 'no', text: 'Non-EU' }, { mark: 'no', text: 'Non-EU' }, { mark: 'no', text: 'Non-EU' }] },
    ],
    note: "Compiled from each platform's published documentation, October to December 2026. All are capable; every one does immutability properly — that is table stakes, not a differentiator; some can be cheaper per device at volume. The distinctions that survive scrutiny are who operates the fleet day to day and where the vendor sits.",
  },
  field: {
    eyebrow: 'Field Report',
    title: "Running in a ship's engine room, at sea",
    narrative: [
      'An engine room is a deliberately unkind place to put a computer. Sustained vibration from a running diesel, heat with nowhere to go, salt in the air, and power that comes and goes with the engine rather than with anyone\'s permission.',
      'The unit reads the engine\'s own CAN bus, a second CAN vibration sensor mounted on the block, and NMEA 0183 navigation data from the ship\'s instruments. It buffers locally and reconciles with the cloud when there is a link — which at sea there frequently is not. The software on it is deployed and updated from shore.',
      'This deployment runs on partner hardware, not one of our own enclosures. That is the ordinary case: an industrial box PC from our hardware partner is entirely adequate here, and HurricaneOS does not care whose metal it is running on.',
    ],
    spec: [
      { label: 'Vessel', value: 'STS Kapitan Głowacki — sail training ship, built c. 1942' },
      { label: 'Engine', value: 'Volvo Penta D6-300' },
      { label: 'Data sources', value: 'Engine CAN bus · dedicated CAN vibration sensor · NMEA 0183 navigation' },
      { label: 'Analysis', value: 'Neritic AI monitors the vessel using CAN data, vibration and NMEA' },
      { label: 'Hardware', value: 'Partner industrial box PC — not our own build' },
      { label: 'Conditions', value: 'Vibration, heat, salt air, unscheduled power loss, intermittent connectivity' },
      { label: 'In service', value: 'Since June 2026' },
    ],
  },
  hardware: {
    eyebrow: 'Hardware',
    // Requirements & onboarding block, rendered under the Platform hardware section.
    onboarding: {
      title: 'Requirements and onboarding',
      requirementsLabel: 'Requirements',
      requirements: '64-bit x86-64 or a supported ARM board; UEFI boot (ARM boards boot through their vendor firmware); TPM 2.0; about 16 GB or more of eMMC or NVMe/SSD; 2 GB RAM or more; internet access at first boot when the fleet is managed from our cloud.',
      startLabel: 'How it starts',
      start: 'You tell us your CPU architecture and boot storage; we build and supply the image for that hardware; your devices are pre-registered with us; each device then provisions itself on first power-on.',
      note: 'Initial bring-up is a deliberate, human-gated project — updates after that are zero-touch.',
    },
    title: 'Three ways to get the hardware under it',
    desc: 'Start on off-the-shelf industrial hardware from our hardware partner — the recommended route and already validated against the OS. Or bring your own x86 or ARM platform that meets the requirements. For a few genuinely punishing projects, we build bespoke hardware ourselves.',
    routes: [
      { label: 'Hardware partner', title: 'Start on HurricaneOS-ready partner hardware', desc: "The recommended way to start. Industrial gateways, vision nodes, DIN-rail compute and vehicle units from our hardware partner's catalogue — off-the-shelf industrial hardware, already validated against the OS. It covers most commercial requirements.", examples: 'Industrial PCs and edge gateways' },
      { label: 'Your own', title: 'Bring the hardware you already ship', desc: '64-bit Intel or AMD with UEFI, or a supported ARM board (for example NVIDIA Jetson), in each case with a TPM 2.0 that meets the requirements. The TPM is a requirement, not a preference. We certify it and maintain it from there. The image is built for your board, so you are not tied to someone else’s upgrade cycle.', examples: 'Intel · AMD · ARM (e.g. NVIDIA Jetson) · TPM 2.0 required' },
      { label: 'In-house', title: 'Bespoke builds for special, demanding projects', desc: 'For a few genuinely punishing projects — salt spray, sustained vibration, shock and thermal extremes — we build the hardware to order, because nothing off the shelf survives it. These are MVP-stage builds, specified per project, not a catalogue product. Physical tamper-response options are scoped per project, to your security requirements.', examples: 'Sealed aluminium enclosure · designed for shock and vibration · tamper response on request · special projects only' },
    ],
  },
  pricing: {
    eyebrow: 'Pricing',
    title: 'Priced per active device.',
    desc: 'A maintained OS update lane with CVE patching, billed per active device per month. Every standard rate is on this page.',
    terms: 'Prices in EUR, excluding VAT. For businesses only; a valid VAT ID is required. Rates are indicative; binding terms are set in your contract.',
    // TRIAL MODEL — free and paid trial.
    // Free: €0 / 1 mo / ≤3 devices / eval-only / supported-profile-only / B2B / no shipped hardware.
    // Paid: €600 one-off / 3 mo + partner-hardware unit on €55/device/mo returnable lease + €950 return undertaking
    // (SIGNED undertaking, no cash held; charged only if the unit is not returned); €600 fee credited to
    // year 1 fees on conversion within 30 days of trial end (not paid out in cash; lease not credited); no auto-renew; hardware returned.
    trialName: 'Free trial', trialPrice: '€0', trialUnit: '1 month · up to 3 devices · evaluation only',
    trialDesc: 'The real OS for one month on a board we already certify — up to 3 devices, business customers, evaluation use only, not for production. We register and set up your devices with you; it is not instant self-serve. A board we have not yet certified needs a custom-profile bring-up first. Trial places are limited.',
    startHere: 'Request free trial', trialCta: 'Request a free trial →',
    paidTrialName: 'Paid trial', paidTrialPrice: '€600', paidTrialUnit: 'one-off · 3 months · partner hardware unit on returnable lease (€55/device/mo, billed separately)',
    paidTrialDesc: 'A hands-on pilot with an evaluation unit from our hardware partner on a returnable lease. The €600 fee is credited against your first-year fees if you convert within 30 days of trial end; it is not paid out in cash, and the lease is not credited. It does not auto-renew, and the unit is returned at trial end. Trial places are limited, and we sign a mutual NDA before the unit ships.',
    paidTrialLines: [
      { label: 'Hardware lease', value: '€55/device/mo (€165 over the 3 months)' },
      { label: 'Return undertaking', value: '€950 return undertaking — signed; nothing is charged if the unit comes back undamaged, and never more than €950' },
    ],
    tiersTitle: 'Per active device, per month, per hardware profile',
    tiersNote: "Graduated tiers — each band's rate applies only to the devices inside it. Choose your telemetry (ours or your own) and your profile (supported or custom). With our telemetry we collect and process device health data for you; with your own, you run your own data pipeline.",
    colTier: 'Tier', colDevices: 'Active devices', colOwn: 'Your own telemetry', colOurs: 'Our telemetry',
    profiles: [
      { name: 'Supported profile', note: 'Hardware we already certify — boards from our hardware partner, or your own board once we certify it. Shared maintenance makes it the lower-cost route to a managed fleet.', rows: [
        { tier: 'Launch', devices: '1–50', own: '€1.90', ours: '€2.80' },
        { tier: 'Production', devices: '51–250', own: '€1.40', ours: '€2.30' },
        { tier: 'Scale', devices: '251–1,000', own: '€1.20', ours: '€1.90' },
        { tier: 'Fleet', devices: '1,001+', own: '€0.95', ours: '€1.40' },
      ], minLabel: 'Monthly minimum per profile', minValue: '€300' },
      { name: 'Custom profile', note: 'Your own board, brought up and maintained as a dedicated profile — kernel and CVE backports.', rows: [
        { tier: 'Launch', devices: '1–50', own: '€3.70', ours: '€4.60' },
        { tier: 'Production', devices: '51–250', own: '€2.80', ours: '€3.70' },
        { tier: 'Scale', devices: '251–1,000', own: '€2.30', ours: '€3.25' },
        { tier: 'Fleet', devices: '1,001+', own: '€1.85', ours: '€2.80' },
      ], minLabel: 'Monthly minimum per profile', minValue: '€850' },
    ],
    minimumNote: "The monthly minimum is a floor, not an extra charge: below it you pay the minimum; above it you pay for your active devices at the rates above. Generous build and log allowances are included; we don't bill usage overages today.",
    calloutNote: 'We count the devices that checked in during the previous month and invoice that number in advance; the count is shown on the invoice. Build and log allowances are fair-use, not billed today.',
    bringupTitle: 'Custom profile bring-up',
    bringup: [
      { label: 'Standard bring-up', price: 'from €15,000' },
      { label: 'Complex bring-up', price: '€25,000–30,000' },
      { label: 'Spread over 12 months', price: '€1,250/mo (12-month commitment)' },
      { label: '24-month commitment', price: '30% off bring-up' },
    ],
    bringupNote: 'A one-time engineering project to certify and maintain your board as its own profile. Pay up front, or spread it over a 12-month commitment.',
    sameTitle: 'Every paid plan includes',
    same: ['Container build + deploy pipeline', 'OTA for containers and OS images', 'Monthly OS update package', 'CVE and kernel maintenance', 'Automatic rollback', '30 container builds/mo', '200 MB container logs/device/mo', 'No device-count cap — you add devices as you grow'],
    addonsTitle: 'Add any time',
    addons: [
      { label: 'Priority security response', price: '+€200–500/profile/mo' },
      { label: 'Extended-hours cover', price: 'from €11,000/yr' },
      { label: '24/7 on-call', price: 'Quoted' },
      { label: 'Customer data hosting', price: 'Off by default · quoted when enabled' },
      { label: 'Deployment options', price: 'On-premises · your own root of trust · offline updates · secure swap — quoted per project' },
    ],
    examplesTitle: 'Worked examples',
    examplesNote: 'Monthly totals per hardware profile, graduated across the bands, shown for both telemetry options. The minimum is a floor: below it you pay the minimum; above it you pay for your active devices at the rates above.',
    colProfile: 'Profile', colBasis: 'What applies',
    examples: [
      { profile: 'Supported', devices: '10', own: '€300/mo', ours: '€300/mo', basis: 'Minimum applies' },
      { profile: 'Supported', devices: '250', own: '€375/mo', ours: '€600/mo', basis: 'Per-device charge' },
      { profile: 'Supported', devices: '2,500', own: '€2,700/mo', ours: '€4,125/mo', basis: 'Per-device charge' },
      { profile: 'Custom', devices: '200', own: '€850/mo', ours: '€850/mo', basis: 'Minimum applies' },
    ],
    examplesFoot: 'Supported 250 = 50 devices at Launch + 200 at Production. Supported 2,500 = the Launch, Production and Scale bands filled, then 1,500 at Fleet. Custom 200 charges to €605 (your own telemetry) / €785 (our telemetry), both below the €850 custom minimum, so the minimum is billed.',
    annualPrepay: 'Prepay annually and get two months free.',
    volumeContact: '10,000+ devices: contact sales.',
    fineprint: 'Subscriptions run for 12 months and are invoiced monthly in advance, per active device and per hardware profile. You start with a trial or a bring-up project; the date from which your production devices are covered is set in your contract. Existing contracts keep their terms until renewal. A device is one unit running our OS; sensors behind it are not counted. We monitor and maintain the OS; your application is yours, and it cannot modify the OS. Hardware support depends on your hardware route and is set out in your contract. Extended-hours and 24/7 cover are available as add-ons.',
    ctaTitle: 'Custom hardware or 10,000+ devices?', ctaNote: "Tell us your board and fleet size and we'll quote the setup. Prepay annually and get two months free.", cta: 'Book a Demo →',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Before you book a demo',
    desc: 'The questions buyers ask us first — answered plainly.',
    items: [
      { q: 'What counts as an "active device"?', a: "One physical unit running HurricaneOS and checking in with the control plane during the month. Sensors, cameras and peripherals wired behind that unit are not counted — only the device running our OS. A unit you've powered down and that stops checking in is not billed as active." },
      { q: 'What does the trial include?', a: "Two ways in. A free 1-month trial runs the real OS on a board we already certify — up to 3 devices, business customers, evaluation only, not for production. For a hands-on pilot with a unit in place, a 3-month paid trial is €600 and ships an evaluation unit from our hardware partner on a returnable lease (€55/device/mo), secured by a €950 return undertaking — a signed commitment to return the unit. Nothing is charged if it comes back undamaged; a unit that is damaged or not returned costs at most €950. The €600 fee is credited against your first-year fees if you convert within 30 days of trial end; it is not paid out in cash, and the lease is not credited. The trial does not auto-renew, and the unit is returned at trial end. Either way you evaluate on real hardware, not a sandbox." },
      { q: '"Our telemetry" versus your own — what\'s the difference?', a: "With our telemetry we collect and process device health data for you through our EU pipeline. With your own telemetry you run your own data pipeline instead — but your container logs still pass through our EU log pipeline, because that's how we operate and repair the fleet. Either way the OS is fully managed by us." },
      { q: 'What happens after I book a demo?', a: 'A human onboarding, not instant self-serve. We talk through your hardware and fleet, then our engineers build and certify the OS image for your board. Bring-up is a deliberate, human-gated project — updates after that are zero-touch, but the initial image is something we build with you.' },
      { q: 'When can my production devices start?', a: 'You start with a trial or, for your own board, a bring-up project. The date from which your production devices are covered is agreed with you and written into your contract.' },
      { q: 'Can I run HurricaneOS on hardware I already ship?', a: "Usually yes. A 64-bit Intel or AMD platform with UEFI, or a supported ARM board, in each case with a TPM 2.0, can be certified as a supported profile. Where your board isn't already supported, a custom-profile bring-up certifies and maintains it as its own profile. The TPM is a hard requirement." },
      { q: 'Where do I get the golden image?', a: "Global Storm builds and supplies it. The image is specific to your hardware type — CPU architecture and boot storage (for example Intel with NVMe/SSD, or eMMC) — so it is not a public download. Request it through the contact form or by email. Before first boot, your devices must be pre-registered with us: a device that is not registered will boot but will not be allowed to provision. The step-by-step flashing procedure comes with the user manual supplied with your device program." },
      { q: 'Can I run HurricaneOS without your cloud?', a: 'Yes, as a per-project option. The control plane and the private registry can run on infrastructure you provide, and devices with no link at all can be updated from an encrypted USB key. Most fleets start on the managed cloud; tell us what your network allows and we scope it with you.' },
      { q: 'Can I use my own root of trust?', a: 'Yes, as a per-project option. The OS and your applications are signed with your own certificate authority. The OS boots only on hardware that carries your certificate, and your applications run only on your OS.' },
    ],
  },
  team: {
    eyebrow: 'Company',
    title: 'Built by engineers who deploy in the field',
    desc: 'We build the full software stack — the immutable operating system and the cloud control plane — and build bespoke hardware ourselves when a project demands it. Two founders, one codebase, no outsourced core.',
    facts: [
      { label: 'Founded', value: 'Warsaw, Poland — incorporated November 2023' },
      { label: 'Engagements', value: 'PwC — joint industrial engagements' },
      { label: 'In the field', value: 'Reading engine CAN and NMEA 0183 in the engine room of a sail training ship since June 2026' },
      { label: 'Discipline', value: 'Embedded systems · OS security · cloud-native delivery' },
    ],
    people: [
      { name: 'Wojciech Żydecki', role: 'Co-Founder & Systems Architect', bio: 'Leads platform architecture and edge deployment strategy across industrial environments.', linkedin: 'https://www.linkedin.com/in/wojciech-zydecki' },
      { name: 'Mohsen Shaali', role: 'Co-Founder & Hardware Lead', bio: 'Designs rugged embedded platforms for demanding edge applications.', linkedin: 'https://www.linkedin.com/in/mohsen-shaali-91031268' },
    ],
  },
  contact: {
    eyebrow: 'Get Started',
    title: 'Book a demo',
    desc: 'Book a 30-minute demo of HurricaneOS or Neritic AI, or ask about a HurricaneOS trial. No commitment to talk.',
    name: 'Name', email: 'Work Email', company: 'Company', interest: "I'm interested in...",
    interestOptions: ['Platform demo', 'Free trial (supported board)', 'Paid trial (partner hardware unit)', 'Custom hardware', 'Data collection & processing', 'Neritic AI', 'Technical partnership', 'Just exploring'],
    message: 'Tell us about your use case', submit: 'Book my demo',
    privacyNote: 'Global Storm sp. z o.o. uses these details to reply to your enquiry and prepare a quote. Submissions are stored in Google Workspace, which may process them in the US. See our', privacyNoteLink: 'Privacy policy',
    success: "Thanks — we'll be in touch within one business day.",
  },
  // Full Art. 206 §1 KSH entry, rendered by sections/Registry.astro at /company/#registry (anchor id is frozen).
  // Values come from data/company.ts: the same source as the footer line and the privacy-policy controller block.
  registry: {
    title: 'Company details',
    rows: [
      { label: 'Company name', value: company.name },
      { label: 'Registered office and address', value: `${company.seat} · ${company.en.address}` },
      { label: 'Registry court', value: company.en.court },
      { label: 'KRS', value: company.krs },
      { label: 'NIP', value: company.nip },
      { label: 'REGON', value: company.regon },
      { label: 'Share capital', value: company.en.capital },
    ],
  },
  footer: {
    place: company.en.place,
    krsLabel: 'KRS',
    detailsLabel: 'Company details',
    desc: 'Immutable, managed edge operating system — on HurricaneOS-ready partner hardware, your own, or bespoke builds for the harshest environments.',
    colPlatform: 'Platform', colCompany: 'Company', colConnect: 'Connect', privacy: 'Privacy', euHosted: 'Platform EU-hosted (within the EEA)',
  },
  compliance: { eyebrow: 'Compliance', title: 'HurricaneOS and EU regulation', desc: 'Three EU regimes touch connected devices, and which one binds you depends on what you do. A good-faith technical mapping, not legal advice.', cta: 'Talk to us' },
  teasers: {
    architecture: { title: "What's actually on the device", link: 'See the full architecture →' },
    field: { eyebrow: 'Field Report', title: 'Running in a ship\'s engine room, at sea', caption: 'In service at sea since June 2026 on the STS Kapitan Głowacki.', link: 'Read the field report →' },
    pricing: { eyebrow: 'Pricing', title: 'Free 1-month trial.', desc: 'Start free on a board we already certify for a month, or take a 3-month paid trial on a leased partner unit. A supported fleet of 10 devices is €300/mo; 250 devices, €375/mo (your own telemetry).', link: 'See full pricing →' },
    closing: { eyebrow: 'Get Started', title: 'See HurricaneOS in action', desc: 'Book a 30-minute demo, or ask about a trial on a board we certify or a leased unit. No commitment to talk.' },
  },
};

const pl: Content = {
  hero: {
    eyebrow: 'System operacyjny edge · hostowane w UE (w ramach EOG) · opublikowane mapowanie NIS2 / RED / CRA',
    title: 'Wdrażaj kod na urządzeniach brzegowych.',
    titleAccent: 'My zajmiemy się resztą.',
    desc: 'HurricaneOS to w pełni zarządzana, niezmienna platforma dla flot urządzeń brzegowych x86 i ARM. Systemem zajmujemy się my: łatami, wdrożeniami i reakcją na CVE. Ty dostarczasz kod aplikacji i nie musisz zatrudniać specjalistów od Linuksa w systemach wbudowanych.',
    cta: 'Umów demo',
    secondary: 'Zobacz cennik',
    note: ['Odporna na zaniki zasilania', 'Bezobsługowe aktualizacje systemu', 'x86 · ARM · UEFI'],
  },
  trust: {
    partnerLabel: 'Projekty przemysłowe z',
    partnerName: 'PwC',
    items: ['Na morzu od czerwca 2026 — STS Kapitan Głowacki', 'Dostawca z UE · hostowane w UE (w ramach EOG) · opublikowane mapowanie NIS2, RED i CRA', 'x86 · ARM · UEFI'],
  },
  platform: {
    eyebrow: 'Platforma',
    title: 'System operacyjny dla sprzętu, który pracuje bez nadzoru',
    desc: 'HurricaneOS zdejmuje z Ciebie wszystko, co leży między Twoim kodem a flotą urządzeń brzegowych. Wdrażasz kontenery, a nie łatki jądra.',
    note: 'Osobno: zespołom, które potrzebują czegoś więcej niż uruchamiania własnego kodu na urządzeniach brzegowych, oferujemy też projekty zbierania i przetwarzania danych. To odrębna usługa z osobną umową, która nie jest częścią subskrypcji systemu. Do monitorowania maszyn służy Neritic AI, nasz własny produkt, który działa razem z HurricaneOS.',
    items: [
      { label: 'Odporność', title: 'Nagłe wyłączenie nie ma czego uszkodzić', desc: 'Wolumin systemowy jest montowany tylko do odczytu, więc nagła utrata zasilania niczego w nim nie zepsuje. Aktualizacja trafia do nieaktywnego slotu, a system przełącza się na nią dopiero po pomyślnym teście działania. Jeśli test się nie powiedzie, bootloader wraca do slotu, który działał. Bez operatora i bez wyjazdu w teren.' },
      { label: 'Bezpieczeństwo', title: 'Tożsamość zakotwiczona w sprzęcie, dostęp domyślnie zablokowany', desc: 'Każde urządzenie przechowuje własny klucz tożsamości w układzie TPM 2.0, którego wymagamy przy certyfikacji każdego profilu sprzętowego, a tożsamość jest zaprojektowana tak, by nie dało się jej skopiować na inne urządzenie.', points: ['Bezpieczny rozruch i szyfrowanie dysku są domyślnie włączone i opierają się na układzie TPM 2.0.', 'Urządzenie i chmura uwierzytelniają się wzajemnie (mTLS).', 'Zapora domyślnie blokuje ruch, a aplikacje działają w odizolowanych kontenerach.', 'Porty komunikacyjne i pozostałe interfejsy wejścia/wyjścia są zamknięte, dopóki ktoś ich wyraźnie nie zatwierdzi. Nośnik USB, którego urządzenie nie oczekuje, nie zostanie ani zamontowany, ani rozpoznany.'], tail: 'Tożsamość sprzętowa, wzajemny TLS i zapora domyślnie blokująca ruch to w Linuksie dla urządzeń brzegowych standard i tak to traktujemy. Liczy się to, że wszystkie te zabezpieczenia odpowiadają wprost art. 3 ust. 3 dyrektywy RED i zasadniczym wymaganiom Cyber Resilience Act, które opisujemy na stronie o zgodności.' },
      { label: 'Zarządzanie', title: 'Platformą zajmujemy się my. Ty piszesz aplikację.', desc: 'Łatanie systemu, aktualizacje, monitorowanie stanu i reagowanie na awarie to nasza praca, a nie zadanie dla Twojego zespołu. Twój zespół wysyła kod do repozytorium, każdy build jest skanowany pod kątem CVE i trafia do Twojego prywatnego rejestru (nigdy do publicznego), a Ty wybierasz, który build trafi na flotę. Większość porównywalnych platform utrzymuje swój system, ale obsługę floty zostawia Tobie. W praktyce oznacza to zatrudnienie kogoś, kto zna Linuksa w systemach wbudowanych, albo przekonanie się po czasie, że ktoś taki był potrzebny.' },
      { label: 'Suwerenność', title: 'Dostawca z UE, gdy pochodzenie ma znaczenie', desc: 'System, warstwa sterowania i inżynieria są nasze: tworzymy je i utrzymujemy w Polsce, a hostujemy w ramach EOG. W obronności, infrastrukturze krytycznej i u podmiotów objętych NIS2 jurysdykcja dostawcy, który utrzymuje Twój łańcuch rozruchu, jest pytaniem przetargowym. Każda porównywalna platforma, którą analizowaliśmy, odpowiada na nie spoza UE. Przepisy UE już obowiązują: od sierpnia 2025 cyberbezpieczeństwo jest obowiązkowe dla nowych bezprzewodowych produktów podłączonych do sieci, a od września 2026 obowiązuje raportowanie wynikające z Cyber Resilience Act.' },
    ],
  },
  architecture: {
    title: 'Co naprawdę znajduje się na urządzeniu',
    desc: 'Cztery partycje, z których tylko jedna jest zapisywalna. Wolumin systemowy jest montowany tylko do odczytu, więc zanik zasilania nie ma w systemie operacyjnym czego uszkodzić.',
    nodes: [
      { label: 'Warstwa sterowania w chmurze', sub: 'stan floty · buildy · wdrożenia', tag: 'mTLS' },
      { label: 'Slot systemu A — wolumin tylko do odczytu', sub: 'aktualnie uruchomiony', tag: 'aktywny', state: 'active' },
      { label: 'Slot systemu B — przyjmuje kolejny obraz', sub: 'weryfikowany przed przełączeniem', tag: 'nieaktywny', state: 'staging' },
      { label: 'Partycja danych', sub: 'jedyny zapisywalny wolumin', tag: 'rw' },
      { label: 'Sprzętowy korzeń zaufania', sub: 'tożsamość urządzenia oparta na sprzęcie', tag: 'TPM 2.0' },
    ],
    notes: [
      { term: 'Dlaczego dwa sloty.', text: 'Aktualizacja nigdy nie dotyka działającego systemu. Jest zapisywana do nieaktywnego slotu, weryfikowana i dopiero potem uruchamiana. Jeśli test działania się nie powiedzie, bootloader wraca do slotu, który działał.' },
      { term: 'Dlaczego tylko do odczytu.', text: 'Najczęstszą przyczyną awarii sprzętu pracującego bez nadzoru jest uszkodzenie systemu plików po nagłym wyłączeniu. Gdy wolumin systemowy nie pozwala na zapis, cała ta klasa awarii znika.' },
      { term: 'Dlaczego klucze w sprzęcie.', text: 'Urządzenie generuje klucz tożsamości wewnątrz układu TPM 2.0 i klucz nigdy go nie opuszcza. Tożsamość jest więc zaprojektowana tak, by nie dało się jej skopiować na inne urządzenie.' },
    ],
  },
  pipeline: {
    eyebrow: 'Dla programistów',
    title: 'Od commita do urządzenia w jednym potoku',
    desc: 'Twój zespół wysyła kod. Platforma buduje go, skanuje i dostarcza na flotę, a wszystko odbywa się w dobrze znanym modelu pracy z Gitem.',
    steps: [
      { label: 'Push', title: 'Commit w Git', desc: 'Wysyłasz zmiany do podłączonej gałęzi. Zwykły Git, bez dodatkowych narzędzi. Build startuje sam.', meta: 'git push' },
      { label: 'Build', title: 'Obraz dla wielu architektur', desc: 'Z każdej usługi powstaje obraz kontenera jednocześnie dla procesorów Intel i ARM. Trafia do Twojego prywatnego rejestru, nigdy do publicznego.', meta: 'intel + arm' },
      { label: 'Skan', title: 'Skan CVE przed wdrożeniem', desc: 'Każdy obraz jest skanowany pod kątem znanych podatności. Wyniki dostajesz osobno dla każdej usługi, według wagi, z odnośnikiem do każdego biuletynu bezpieczeństwa. Problem wychodzi przy buildzie, a nie po incydencie.', meta: 'przy każdym buildzie' },
      { label: 'Wdrożenie', title: 'Ty wybierasz build', desc: 'Wdrożenie jest ręczne i świadome: nowy build nigdy nie wdraża się sam. Wybierasz sprawdzony build i jednym poleceniem wdrażasz go na jedno urządzenie albo na całą flotę.', meta: 'ręcznie · odwracalnie' },
      { label: 'Uruchomienie', title: 'Urządzenia przechodzą na nową wersję', desc: 'Każde urządzenie pobiera obraz dla swojego procesora, uruchamia go w odizolowanym kontenerze i na bieżąco odsyła informacje o stanie. Poprzedni slot systemu zostaje na wypadek wycofania.', meta: 'atomowo · z wycofaniem' },
    ],
  },
  console: {
    eyebrow: 'Warstwa sterowania',
    title: 'Każde urządzenie, każda wersja, jeden widok',
    desc: 'Docelowy stan floty jest zapisany w warstwie sterowania, a każde urządzenie samo do niego dąży. Widzisz stan, wersję systemu i działające kontenery każdego urządzenia. Wybrany build wdrażasz jednym poleceniem na jedno urządzenie albo na całą flotę, a żeby wycofać zmiany, ponownie wdrażasz sprawdzony build. Nikt nie musi jechać na miejsce.',
    path: 'flota / profile / partner-industrial-pc',
    badge: '1284 urządzenia',
    stats: [
      { label: 'Na wersji docelowej', value: '1276' },
      { label: 'W trakcie aktualizacji', value: '6' },
      { label: 'Wycofane', value: '2' },
      { label: 'Bez łączności', value: '0' },
    ],
    columns: ['Urządzenie', 'Wersja systemu', 'Slot rozruchu', 'Stan', 'Ostatni kontakt'],
    rows: [
      { id: 'gs-3f9a21c4', version: '2.4.1', bank: 'A', state: 'ok', label: 'sprawne', seen: '12 s temu' },
      { id: 'gs-8b7e04d1', version: '2.4.1', bank: 'A', state: 'ok', label: 'sprawne', seen: '34 s temu' },
      { id: 'gs-1c55ba90', version: '2.4.1', bank: 'B', state: 'warn', label: 'aktualizacja', seen: '8 s temu' },
      { id: 'gs-d024e7f6', version: '2.4.1', bank: 'A', state: 'ok', label: 'sprawne', seen: '2 min temu' },
      { id: 'gs-47ab9e02', version: '2.3.8', bank: 'A', state: 'info', label: 'wycofane', seen: '1 min temu' },
    ],
    foot: 'To ilustracja widoku floty, a nie zrzut ekranu produktu. Identyfikatory urządzeń i liczby są przykładowe.',
  },
  deploy: {
    title: 'Zarządzanie z naszej chmury, w Twojej infrastrukturze albo całkowicie offline',
    desc: 'Większość flot zaczyna od zarządzanej chmury. Gdy sieć jest zamknięta albo klucze muszą należeć do Ciebie, ta sama platforma działa na Twoich warunkach.',
    items: [
      { label: 'Twoje klucze', title: 'Własny korzeń zaufania', desc: 'System i Twoje aplikacje są podpisywane Twoim własnym urzędem certyfikacji. System uruchamia się tylko na sprzęcie z Twoim certyfikatem, a Twoje aplikacje działają tylko w Twoim systemie. W razie potrzeby można je przypisać do konkretnych urządzeń.' },
      { label: 'Twoja infrastruktura', title: 'Warstwa sterowania u Ciebie (on-premises)', desc: 'Warstwę sterowania i prywatny rejestr uruchamiasz w infrastrukturze, którą zapewniasz, zamiast w naszej chmurze.' },
      { label: 'Bez łączności', title: 'Aktualizacje offline', desc: 'Budujesz pakiet aktualizacji, zapisujesz go na szyfrowanym nośniku USB i wkładasz do urządzenia. Urządzenie sprawdza podpis, a potem aktualizuje aplikacje albo cały system. Bez udziału chmury.' },
      { label: 'Bez dysku', title: 'Secure swap', desc: 'Dla urządzeń bez dysku: minimalny system uruchamia się bezpiecznie, pobiera pełny obraz szyfrowanym łączem i uruchamia go z pamięci. Na urządzeniu nic nie zostaje zapisane, a po nieoczekiwanym restarcie warstwa sterowania może odmówić wydania obrazu i podnieść alarm. Przy każdym starcie potrzebna jest osiągalna sieć.' },
    ],
    note: 'Każdy z tych wariantów uzgadniamy i wdrażamy osobno dla projektu.',
    teaser: 'Zamknięta sieć albo klucze, które muszą należeć do Ciebie? Zobacz warianty wdrożenia →',
  },
  ownBuild: {
    title: 'Cała platforma brzegowa, a nie tylko system operacyjny',
    desc: 'Zbudowanie obrazu Linuksa to łatwiejsza część. Prawdziwa praca to utrzymanie floty przez lata: budowanie, łatanie i aktualizacje. Tę pracę wykonujemy za Ciebie.',
    listLabel: 'Budując system samodzielnie, bierzesz też na siebie',
    items: [
      { title: 'Aktualizacje, które nie unieruchomią urządzenia', desc: 'Każda aktualizacja trafia do nieaktywnego slotu, a system uruchamia się z niej dopiero po pomyślnym teście działania. Jeśli test się nie powiedzie, urządzenie wraca do slotu, który działał.' },
      { title: 'Jądro i sterowniki dla każdej płyty', desc: 'Budujemy i certyfikujemy obraz dla Twojej płyty (x86-64 lub wspierany ARM) i od tej chwili go utrzymujemy.' },
      { title: 'Potok budowania, skanowania i wydań', desc: 'Twój zespół wysyła kod do Gita. Każdy build powstaje dla Intela i ARM i jest skanowany pod kątem znanych podatności.' },
      { title: 'Hosting każdego obrazu i buildu', desc: 'Każdy build trafia do Twojego prywatnego rejestru, nigdy do publicznego. Sam wybierasz, który wdrożyć.' },
      { title: 'Podgląd każdego urządzenia w terenie', desc: 'Stan, wersja systemu i działające kontenery każdego urządzenia oraz sprawdzony build, do którego można wrócić.' },
    ],
    closing: 'HurricaneOS to obraz i cała ta lista.',
  },
  compare: {
    eyebrow: 'Alternatywy',
    title: 'Czym różnimy się od platform, które też bierzesz pod uwagę',
    desc: 'Dojrzałe platformy linuksowe dla urządzeń brzegowych dobrze sobie z tym radzą. Nie będziemy udawać, że jest inaczej, ani przypisywać sobie zabezpieczeń, które ma każda z nich. Poniżej to, co naprawdę przesądza o wyborze.',
    scrollHint: 'Przewiń tabelę w bok, żeby zobaczyć wszystkie kolumny →',
    columns: ['HurricaneOS', 'System oparty na snapach', 'Platforma kontenerowa dla flot', 'System dostawcy modułów'],
    rows: [
      { axis: 'Niezmienny wolumin systemowy', cells: [{ mark: 'yes', text: 'Z założenia tylko do odczytu' }, { mark: 'yes', text: 'Oparty na snapach' }, { mark: 'yes', text: 'Tylko do odczytu' }, { mark: 'yes', text: 'Oparty na OSTree' }] },
      { axis: 'Automatyczny powrót po nieudanej aktualizacji', cells: [{ mark: 'yes', text: 'Na poziomie bootloadera, bez operatora' }, { mark: 'yes', text: 'Jądro i system bazowy wracają po nieudanym rozruchu' }, { mark: 'yes', text: 'Aktualizacje systemu hosta' }, { mark: 'yes', text: 'Wycofanie w OSTree' }] },
      { axis: 'Działa na Twoim obecnym sprzęcie', cells: [{ mark: 'yes', text: 'x86-64 lub wspierane płyty ARM z TPM 2.0. Obraz budujemy i certyfikujemy dla każdej płyty' }, { mark: 'yes', text: 'Płyty certyfikowane; pozostałe za opłatą' }, { mark: 'yes', text: 'Lista wspieranych typów urządzeń' }, { mark: 'no', text: 'Zbudowany wokół własnych modułów dostawcy' }] },
      { axis: 'Kto na co dzień zajmuje się flotą', cells: [{ mark: 'yes', text: 'My: łatanie, wdrożenia, monitoring, reagowanie' }, { mark: 'no', text: 'Ty, z własnym sklepem i narzędziami' }, { mark: 'no', text: 'Ty, w ich panelu' }, { mark: 'no', text: 'Ty, w ich chmurze' }] },
      { axis: 'Jurysdykcja dostawcy', cells: [{ mark: 'yes', text: 'Polska — UE' }, { mark: 'no', text: 'Poza UE' }, { mark: 'no', text: 'Poza UE' }, { mark: 'no', text: 'Poza UE' }] },
    ],
    note: 'Opracowano na podstawie publicznej dokumentacji każdej z platform, stan z okresu od października do grudnia 2026. Wszystkie są dojrzałe i każda poprawnie realizuje niezmienność: to standard, a nie wyróżnik. Niektóre mogą być tańsze w przeliczeniu na urządzenie przy dużej skali. Różnice, które wytrzymują weryfikację, to: kto na co dzień zajmuje się flotą i gdzie ma siedzibę dostawca.',
  },
  field: {
    eyebrow: 'Raport z terenu',
    title: 'Pracuje w maszynowni żaglowca, na morzu',
    narrative: [
      'Maszynownia to z natury nieprzyjazne miejsce dla komputera. Ciągłe wibracje pracującego diesla, ciepło, które nie ma gdzie ujść, sól w powietrzu i zasilanie, które pojawia się i znika razem z silnikiem, a nie wtedy, gdy ktoś na to pozwoli.',
      'Urządzenie odczytuje magistralę CAN silnika, drugi czujnik wibracji na CAN zamontowany na bloku silnika oraz dane nawigacyjne NMEA 0183 z przyrządów statku. Dane buforuje lokalnie i uzgadnia stan z chmurą, gdy jest łączność, a na morzu często jej nie ma. Oprogramowanie na nim wdrażamy i aktualizujemy z lądu.',
      'To wdrożenie działa na sprzęcie partnera, a nie w naszej obudowie. I to jest typowy przypadek: komputer przemysłowy od naszego partnera sprzętowego w zupełności tu wystarcza, a dla HurricaneOS nie ma znaczenia, czyj to sprzęt.',
    ],
    spec: [
      { label: 'Jednostka', value: 'STS Kapitan Głowacki — żaglowiec szkolny, zbudowany ok. 1942' },
      { label: 'Silnik', value: 'Volvo Penta D6-300' },
      { label: 'Źródła danych', value: 'Magistrala CAN silnika · osobny czujnik wibracji CAN · nawigacja NMEA 0183' },
      { label: 'Analiza', value: 'Neritic AI monitoruje statek na podstawie danych CAN, wibracji i NMEA' },
      { label: 'Sprzęt', value: 'Komputer przemysłowy partnera, a nie nasza konstrukcja' },
      { label: 'Warunki', value: 'Wibracje, wysoka temperatura, zasolone powietrze, nieplanowane zaniki zasilania, przerywana łączność' },
      { label: 'W eksploatacji', value: 'Od czerwca 2026' },
    ],
  },
  hardware: {
    eyebrow: 'Sprzęt',
    onboarding: {
      title: 'Wymagania i wdrożenie',
      requirementsLabel: 'Wymagania',
      requirements: '64-bitowy procesor x86-64 lub wspierana płyta ARM; rozruch UEFI (płyty ARM startują przez firmware producenta); TPM 2.0; co najmniej ok. 16 GB pamięci eMMC albo NVMe/SSD; co najmniej 2 GB RAM; dostęp do internetu przy pierwszym uruchomieniu, jeśli flotą zarządzasz z naszej chmury.',
      startLabel: 'Jak to przebiega',
      start: 'Podajesz architekturę procesora i nośnik rozruchowy. Budujemy i dostarczamy obraz dla tego sprzętu, a Twoje urządzenia wstępnie u siebie rejestrujemy. Przy pierwszym włączeniu każde urządzenie konfiguruje się samo.',
      note: 'Pierwsze uruchomienie to zaplanowany projekt z udziałem inżynierów. Późniejsze aktualizacje są już bezobsługowe.',
    },
    title: 'Trzy drogi do sprzętu',
    desc: 'Zacznij od gotowego sprzętu przemysłowego naszego partnera sprzętowego. To zalecana droga, bo ten sprzęt jest już sprawdzony z systemem. Możesz też wykorzystać własną platformę x86 lub ARM, która spełnia wymagania. Do kilku wyjątkowo wymagających projektów sami budujemy sprzęt na zamówienie.',
    routes: [
      { label: 'Partner sprzętowy', title: 'Zacznij od sprzętu partnera gotowego na HurricaneOS', desc: 'Zalecany sposób na start. Bramy przemysłowe, węzły wizyjne, komputery na szynę DIN i komputery pojazdowe z katalogu naszego partnera sprzętowego: sprzęt przemysłowy dostępny od ręki, już sprawdzony z systemem. Pokrywa większość komercyjnych wymagań.', examples: 'Komputery przemysłowe i bramy brzegowe' },
      { label: 'Twój', title: 'Wykorzystaj swój obecny sprzęt', desc: '64-bitowa platforma Intel lub AMD z UEFI albo wspierana płyta ARM (na przykład NVIDIA Jetson), w każdym przypadku z TPM 2.0 spełniającym wymagania. TPM to wymóg, a nie preferencja. Certyfikujemy Twój sprzęt i od tej chwili go utrzymujemy. Obraz budujemy pod Twoją płytę, więc nie zależysz od cudzego cyklu wymiany sprzętu.', examples: 'Intel · AMD · ARM (np. NVIDIA Jetson) · wymagany TPM 2.0' },
      { label: 'Nasz', title: 'Konstrukcje na zamówienie do specjalnych, wymagających projektów', desc: 'Do kilku wyjątkowo wymagających projektów (mgła solna, długotrwałe wibracje, udary i skrajne temperatury) budujemy sprzęt na zamówienie, bo żaden gotowy tego nie wytrzyma. To konstrukcje w fazie MVP, specyfikowane osobno dla każdego projektu, a nie produkt katalogowy. Opcje reakcji na fizyczną ingerencję w urządzenie ustalamy osobno dla każdego projektu, pod Twoje wymagania bezpieczeństwa.', examples: 'Szczelna obudowa aluminiowa · zaprojektowana na udary i wibracje · reakcja na ingerencję na życzenie · tylko projekty specjalne' },
    ],
  },
  pricing: {
    eyebrow: 'Cennik',
    title: 'Cena za aktywne urządzenie.',
    desc: 'Utrzymywana linia aktualizacji systemu z łataniem CVE, rozliczana miesięcznie za każde aktywne urządzenie. Wszystkie standardowe stawki są na tej stronie.',
    terms: 'Ceny w EUR, bez VAT. Oferta wyłącznie dla firm; wymagany ważny numer VAT. Stawki mają charakter orientacyjny; wiążące warunki określa umowa.',
    trialName: 'Bezpłatny okres próbny', trialPrice: '0 €', trialUnit: '1 miesiąc · do 3 urządzeń · wyłącznie do oceny',
    trialDesc: 'Prawdziwy system przez miesiąc na płycie, którą już certyfikujemy: do 3 urządzeń, dla firm, wyłącznie do oceny, nie do użytku produkcyjnego. Urządzenia rejestrujemy i konfigurujemy razem z Tobą, więc nie jest to samoobsługowa rejestracja od ręki. Płyta, której jeszcze nie certyfikowaliśmy, wymaga najpierw uruchomienia profilu własnego. Liczba miejsc jest ograniczona.',
    startHere: 'Poproś o okres próbny', trialCta: 'Poproś o bezpłatny okres próbny →',
    paidTrialName: 'Płatny okres próbny', paidTrialPrice: '600 €', paidTrialUnit: 'jednorazowo · 3 miesiące · urządzenie partnera w najmie (55 €/urządzenie/mies., płatne osobno)',
    paidTrialDesc: 'Pilotaż na urządzeniu testowym od naszego partnera sprzętowego, wziętym w najem i zwracanym po okresie próbnym. Opłatę 600 € zaliczamy na poczet opłat za pierwszy rok, jeśli przejdziesz na plan w ciągu 30 dni od końca okresu próbnego. Nie wypłacamy jej w gotówce, a najem nie podlega zaliczeniu. Okres próbny nie przedłuża się automatycznie, a po jego zakończeniu urządzenie trzeba zwrócić. Liczba miejsc jest ograniczona, a przed wysyłką urządzenia podpisujemy wzajemną umowę o poufności (NDA).',
    paidTrialLines: [
      { label: 'Najem sprzętu', value: '55 €/urządzenie/mies. (165 € za 3 miesiące)' },
      { label: 'Zobowiązanie do zwrotu', value: '950 € — podpisujesz zobowiązanie do zwrotu; niczego nie pobieramy, jeśli urządzenie wróci nieuszkodzone, a w innym razie najwyżej 950 €' },
    ],
    tiersTitle: 'Za aktywne urządzenie, miesięcznie, na profil sprzętowy',
    tiersNote: 'Stawki progowe: stawka danego progu dotyczy tylko urządzeń, które się w nim mieszczą. Wybierz telemetrię (naszą lub własną) oraz profil (wspierany lub własny). Przy naszej telemetrii zbieramy i przetwarzamy dane o stanie urządzeń za Ciebie, a przy własnej korzystasz z własnego potoku danych.',
    colTier: 'Próg', colDevices: 'Aktywne urządzenia', colOwn: 'Twoja telemetria', colOurs: 'Nasza telemetria',
    profiles: [
      { name: 'Profil wspierany', note: 'Sprzęt, który już certyfikujemy: płyty od naszego partnera sprzętowego albo Twoja własna płyta, gdy ją scertyfikujemy. Wspólne utrzymanie to tańsza droga do zarządzanej floty.', rows: [
        { tier: 'Launch', devices: '1–50', own: '1,90 €', ours: '2,80 €' },
        { tier: 'Production', devices: '51–250', own: '1,40 €', ours: '2,30 €' },
        { tier: 'Scale', devices: '251–1 000', own: '1,20 €', ours: '1,90 €' },
        { tier: 'Fleet', devices: '1 001+', own: '0,95 €', ours: '1,40 €' },
      ], minLabel: 'Minimum miesięczne na profil', minValue: '300 €' },
      { name: 'Profil własny', note: 'Twoja własna płyta, uruchomiona i utrzymywana jako osobny profil: jądro i backporty poprawek CVE.', rows: [
        { tier: 'Launch', devices: '1–50', own: '3,70 €', ours: '4,60 €' },
        { tier: 'Production', devices: '51–250', own: '2,80 €', ours: '3,70 €' },
        { tier: 'Scale', devices: '251–1 000', own: '2,30 €', ours: '3,25 €' },
        { tier: 'Fleet', devices: '1 001+', own: '1,85 €', ours: '2,80 €' },
      ], minLabel: 'Minimum miesięczne na profil', minValue: '850 €' },
    ],
    minimumNote: 'Minimum miesięczne to kwota minimalna, a nie dodatkowa opłata: poniżej niej płacisz minimum, powyżej płacisz za aktywne urządzenia według powyższych stawek. W cenie są wysokie limity buildów i logów; przekroczeń dziś nie rozliczamy.',
    calloutNote: 'Liczymy urządzenia, które zgłosiły się w poprzednim miesiącu, i fakturujemy tę liczbę z góry; liczba jest podana na fakturze. Limity buildów i logów działają na zasadzie uczciwego korzystania (fair use) i dziś nie są rozliczane.',
    bringupTitle: 'Uruchomienie profilu własnego',
    bringup: [
      { label: 'Uruchomienie standardowe', price: 'od 15 000 €' },
      { label: 'Uruchomienie złożone', price: '25 000–30 000 €' },
      { label: 'W ratach przez 12 miesięcy', price: '1 250 €/mies. (zobowiązanie na 12 miesięcy)' },
      { label: 'Zobowiązanie na 24 miesiące', price: 'uruchomienie tańsze o 30%' },
    ],
    bringupNote: 'Jednorazowy projekt inżynierski, w którym certyfikujemy Twoją płytę i zaczynamy ją utrzymywać jako osobny profil. Płacisz z góry albo w ratach w ramach zobowiązania na 12 miesięcy.',
    sameTitle: 'Każdy płatny plan zawiera',
    same: ['Potok budowania i wdrażania kontenerów', 'Aktualizacje OTA kontenerów i obrazów systemu', 'Comiesięczny pakiet aktualizacji systemu', 'Poprawki CVE i utrzymanie jądra', 'Automatyczne wycofanie', '30 buildów kontenerów/mies.', '200 MB logów kontenerów/urządzenie/mies.', 'Bez limitu liczby urządzeń: dodajesz je w miarę rozwoju'],
    addonsTitle: 'Dodatki dostępne w każdej chwili',
    addons: [
      { label: 'Priorytetowa reakcja w sprawach bezpieczeństwa', price: '+200–500 €/profil/mies.' },
      { label: 'Wsparcie w rozszerzonych godzinach', price: 'od 11 000 €/rok' },
      { label: 'Dyżur 24/7', price: 'Wycena indywidualna' },
      { label: 'Hosting danych klienta', price: 'Domyślnie wyłączony · wycena po włączeniu' },
      { label: 'Warianty wdrożenia', price: 'Warstwa sterowania u Ciebie · własny korzeń zaufania · aktualizacje offline · secure swap. Wycena dla projektu' },
    ],
    examplesTitle: 'Przykłady wyliczeń',
    examplesNote: 'Miesięczne kwoty na profil sprzętowy, liczone kolejno według progów, dla obu opcji telemetrii. Minimum to kwota minimalna: poniżej niej płacisz minimum, powyżej płacisz za aktywne urządzenia według powyższych stawek.',
    colProfile: 'Profil', colBasis: 'Co obowiązuje',
    examples: [
      { profile: 'Wspierany', devices: '10', own: '300 €/mies.', ours: '300 €/mies.', basis: 'Obowiązuje minimum' },
      { profile: 'Wspierany', devices: '250', own: '375 €/mies.', ours: '600 €/mies.', basis: 'Opłata za urządzenie' },
      { profile: 'Wspierany', devices: '2 500', own: '2 700 €/mies.', ours: '4 125 €/mies.', basis: 'Opłata za urządzenie' },
      { profile: 'Własny', devices: '200', own: '850 €/mies.', ours: '850 €/mies.', basis: 'Obowiązuje minimum' },
    ],
    examplesFoot: 'Wspierany 250 = 50 urządzeń w progu Launch + 200 w Production. Wspierany 2 500 = pełne progi Launch, Production i Scale, a następnie 1 500 w Fleet. Własny 200 daje 605 € (Twoja telemetria) / 785 € (nasza telemetria); obie kwoty są niższe od minimum 850 € dla profilu własnego, więc rozliczane jest minimum.',
    annualPrepay: 'Zapłać z góry za rok i zyskaj dwa miesiące gratis.',
    volumeContact: '10 000+ urządzeń: skontaktuj się z działem sprzedaży.',
    fineprint: 'Subskrypcja trwa 12 miesięcy i jest fakturowana co miesiąc z góry, za aktywne urządzenie, osobno dla każdego profilu sprzętowego. Zaczynasz od okresu próbnego albo projektu uruchomienia; datę, od której obejmujemy Twoje urządzenia produkcyjne, określa umowa. Istniejące umowy zachowują swoje warunki do odnowienia. Urządzenie to jeden egzemplarz sprzętu z naszym systemem; podłączone do niego czujniki nie są liczone. Monitorujemy i utrzymujemy system; Twoja aplikacja należy do Ciebie i nie może modyfikować systemu. Zakres wsparcia sprzętu zależy od wybranej drogi do sprzętu i jest określony w Twojej umowie. Wsparcie w rozszerzonych godzinach i dyżur 24/7 są dostępne jako dodatki.',
    ctaTitle: 'Niestandardowy sprzęt albo ponad 10 000 urządzeń?', ctaNote: 'Podaj model płyty i wielkość floty, a wycenimy wdrożenie. Zapłać z góry za rok i zyskaj dwa miesiące gratis.', cta: 'Umów demo →',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Zanim umówisz demo',
    desc: 'Pytania, które klienci zadają nam na początku. Odpowiadamy wprost.',
    items: [
      { q: 'Co liczy się jako „aktywne urządzenie”?', a: 'Jedno fizyczne urządzenie z systemem HurricaneOS, które w danym miesiącu łączy się z warstwą sterowania. Czujniki, kamery i urządzenia peryferyjne podłączone do niego nie są liczone; liczy się tylko urządzenie z naszym systemem. Wyłączone urządzenie, które przestało się łączyć, nie jest rozliczane jako aktywne.' },
      { q: 'Co obejmuje okres próbny?', a: 'Są dwie możliwości. Bezpłatny, miesięczny okres próbny to prawdziwy system na płycie, którą już certyfikujemy: do 3 urządzeń, dla firm, wyłącznie do oceny, nie do użytku produkcyjnego. Jeśli chcesz pilotażu z urządzeniem u siebie, 3-miesięczny płatny okres próbny kosztuje 600 € i obejmuje urządzenie testowe od naszego partnera sprzętowego, wzięte w najem (55 €/urządzenie/mies.) i zwracane po okresie próbnym. Zabezpieczeniem jest zobowiązanie do zwrotu na 950 €: podpisujesz je i niczego nie pobieramy, jeśli urządzenie wróci nieuszkodzone. Za urządzenie uszkodzone lub niezwrócone zapłacisz najwyżej 950 €. Opłatę 600 € zaliczamy na poczet opłat za pierwszy rok, jeśli przejdziesz na plan w ciągu 30 dni od końca okresu próbnego. Nie wypłacamy jej w gotówce, a najem nie podlega zaliczeniu. Okres próbny nie przedłuża się automatycznie, a po jego zakończeniu urządzenie trzeba zwrócić. W obu przypadkach oceniasz system na prawdziwym sprzęcie, a nie w środowisku testowym.' },
      { q: 'Czym różni się „nasza telemetria” od Twojej własnej?', a: 'Przy naszej telemetrii to my zbieramy i przetwarzamy dane o stanie urządzeń w naszym unijnym potoku danych. Przy własnej telemetrii prowadzisz własny potok danych, ale logi kontenerów nadal przechodzą przez nasz unijny potok logów, bo w ten sposób obsługujemy i naprawiamy flotę. W obu przypadkach systemem w całości zarządzamy my.' },
      { q: 'Co się dzieje po umówieniu demo?', a: 'Wdrożenie prowadzą nasi inżynierowie; nie jest to samoobsługowa rejestracja od ręki. Omawiamy Twój sprzęt i flotę, a potem budujemy i certyfikujemy obraz systemu dla Twojej płyty. Pierwsze uruchomienie to zaplanowany projekt, w którym pierwszy obraz budujemy wspólnie z Tobą. Późniejsze aktualizacje są już bezobsługowe.' },
      { q: 'Od kiedy mogą działać moje urządzenia produkcyjne?', a: 'Zaczynasz od okresu próbnego albo, jeśli masz własną płytę, od projektu uruchomienia. Datę, od której obejmujemy Twoje urządzenia produkcyjne, ustalamy z Tobą i zapisujemy w umowie.' },
      { q: 'Czy mogę uruchomić HurricaneOS na sprzęcie, który już mam?', a: 'Zwykle tak. 64-bitowa platforma Intel lub AMD z UEFI albo wspierana płyta ARM, w każdym przypadku z TPM 2.0, może zostać certyfikowana jako profil wspierany. Jeśli Twoja płyta nie jest jeszcze wspierana, w ramach uruchomienia profilu własnego certyfikujemy ją i utrzymujemy jako osobny profil. TPM jest wymogiem bezwzględnym.' },
      { q: 'Skąd wziąć obraz wzorcowy (golden image)?', a: 'Buduje go i dostarcza Global Storm. Obraz jest przygotowany pod Twój typ sprzętu, czyli architekturę procesora i nośnik rozruchowy (na przykład Intel z NVMe/SSD albo eMMC), więc nie udostępniamy go publicznie do pobrania. Poproś o niego przez formularz kontaktowy albo mailem. Przed pierwszym uruchomieniem urządzenie musi być u nas wstępnie zarejestrowane: niezarejestrowane urządzenie uruchomi się, ale nie zostanie dopuszczone do konfiguracji. Procedurę wgrywania obrazu krok po kroku opisuje instrukcja użytkownika dostarczana w ramach programu urządzeń.' },
      { q: 'Czy HurricaneOS może działać bez Waszej chmury?', a: 'Tak, jako wariant uzgadniany dla projektu. Warstwę sterowania i prywatny rejestr można uruchomić w infrastrukturze, którą zapewniasz, a urządzenia bez żadnej łączności można aktualizować z szyfrowanego nośnika USB. Większość flot zaczyna od zarządzanej chmury. Powiedz nam, na co pozwala Twoja sieć, a zakres ustalimy razem z Tobą.' },
      { q: 'Czy mogę mieć własny korzeń zaufania?', a: 'Tak, jako wariant uzgadniany dla projektu. System i Twoje aplikacje są podpisywane Twoim własnym urzędem certyfikacji. System uruchamia się tylko na sprzęcie z Twoim certyfikatem, a Twoje aplikacje działają tylko w Twoim systemie.' },
    ],
  },
  team: {
    eyebrow: 'Firma',
    title: 'Tworzą go inżynierowie, którzy sami wdrażają w terenie',
    desc: 'Tworzymy całe oprogramowanie, czyli niezmienny system operacyjny i warstwę sterowania w chmurze, a gdy projekt tego wymaga, sami budujemy sprzęt na zamówienie. Dwóch założycieli, jedna baza kodu, a kluczowych prac nie zlecamy na zewnątrz.',
    facts: [
      { label: 'Siedziba', value: 'Warszawa, Polska — zarejestrowana w listopadzie 2023' },
      { label: 'Współpraca', value: 'PwC — wspólne projekty przemysłowe' },
      { label: 'W terenie', value: 'Od czerwca 2026 odczytuje CAN silnika i NMEA 0183 w maszynowni żaglowca szkolnego' },
      { label: 'Specjalizacja', value: 'Systemy wbudowane · bezpieczeństwo systemów operacyjnych · dostarczanie oprogramowania w modelu cloud-native' },
    ],
    people: [
      { name: 'Wojciech Żydecki', role: 'Współzałożyciel i architekt systemów', bio: 'Odpowiada za architekturę platformy i strategię wdrożeń na urządzeniach brzegowych w przemyśle.', linkedin: 'https://www.linkedin.com/in/wojciech-zydecki' },
      { name: 'Mohsen Shaali', role: 'Współzałożyciel, odpowiada za sprzęt', bio: 'Projektuje wytrzymałe platformy wbudowane do wymagających zastosowań brzegowych.', linkedin: 'https://www.linkedin.com/in/mohsen-shaali-91031268' },
    ],
  },
  contact: {
    eyebrow: 'Zacznij',
    title: 'Umów demo',
    desc: 'Umów 30-minutowe demo HurricaneOS lub Neritic AI albo zapytaj o okres próbny HurricaneOS. Rozmowa do niczego nie zobowiązuje.',
    name: 'Imię', email: 'E-mail służbowy', company: 'Firma', interest: 'Interesuje mnie...',
    interestOptions: ['Demo platformy', 'Bezpłatny okres próbny (wspierana płyta)', 'Płatny okres próbny (urządzenie od partnera sprzętowego)', 'Sprzęt na zamówienie', 'Zbieranie i przetwarzanie danych', 'Neritic AI', 'Partnerstwo techniczne', 'Na razie się rozglądam'],
    message: 'Opisz swoje zastosowanie', submit: 'Umów demo',
    privacyNote: 'Global Storm sp. z o.o. wykorzysta te dane, aby odpowiedzieć na zapytanie i przygotować wycenę. Zgłoszenia są przechowywane w Google Workspace, który może je przetwarzać w USA. Zobacz naszą', privacyNoteLink: 'Politykę prywatności',
    success: 'Dziękujemy — odezwiemy się w ciągu jednego dnia roboczego.',
  },
  registry: {
    title: 'Dane rejestrowe spółki',
    rows: [
      { label: 'Firma', value: company.name },
      { label: 'Siedziba i adres', value: `${company.seat} · ${company.pl.address}` },
      { label: 'Sąd rejestrowy', value: company.pl.court },
      { label: 'KRS', value: company.krs },
      { label: 'NIP', value: company.nip },
      { label: 'REGON', value: company.regon },
      { label: 'Kapitał zakładowy', value: company.pl.capital },
    ],
  },
  footer: {
    place: company.pl.place,
    krsLabel: 'KRS',
    detailsLabel: 'Dane rejestrowe',
    desc: 'Niezmienny, zarządzany system operacyjny dla urządzeń brzegowych: na sprzęcie partnera gotowym na HurricaneOS, na Twoim własnym albo na konstrukcjach na zamówienie do najtrudniejszych warunków.',
    colPlatform: 'Platforma', colCompany: 'Firma', colConnect: 'Kontakt', privacy: 'Prywatność', euHosted: 'Platforma hostowana w UE (w ramach EOG)',
  },
  compliance: { eyebrow: 'Zgodność', title: 'HurricaneOS a regulacje UE', desc: 'Urządzeń podłączonych do sieci dotyczą trzy unijne regulacje, a to, która wiąże Ciebie, zależy od Twojej roli. To mapowanie techniczne sporządzone w dobrej wierze, a nie porada prawna.', cta: 'Porozmawiajmy' },
  teasers: {
    architecture: { title: 'Co naprawdę znajduje się na urządzeniu', link: 'Zobacz pełną architekturę →' },
    field: { eyebrow: 'Raport z terenu', title: 'Pracuje w maszynowni żaglowca, na morzu', caption: 'Na morzu od czerwca 2026 na STS Kapitan Głowacki.', link: 'Przeczytaj raport z terenu →' },
    pricing: { eyebrow: 'Cennik', title: 'Bezpłatny miesięczny okres próbny.', desc: 'Zacznij bezpłatnie, przez miesiąc, na płycie, którą już certyfikujemy, albo wybierz 3-miesięczny płatny okres próbny na urządzeniu partnera wziętym w najem. Wspierana flota 10 urządzeń to 300 €/mies., a 250 urządzeń to 375 €/mies. (przy własnej telemetrii).', link: 'Zobacz pełny cennik →' },
    closing: { eyebrow: 'Zacznij', title: 'Zobacz HurricaneOS w działaniu', desc: 'Umów 30-minutowe demo albo zapytaj o okres próbny na płycie, którą certyfikujemy, lub na urządzeniu w najmie. Rozmowa do niczego nie zobowiązuje.' },
  },
};

export const content: Record<Locale, Content> = { en, pl };
