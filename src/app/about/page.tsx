import type { Metadata } from "next";
import Link from "next/link";
import {
  Github,
  Linkedin,
  Youtube,
  Award,
  Shield,
  CheckCircle,
  Clock,
  Mountain,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Michael Tillman: a Cisco Red Badge consulting engineer in Hawaii who designs enterprise networks, guides the decisions around them, and climbs rock when the laptop is closed.",
};

const focusAreas = [
  {
    name: "SD-Access and Catalyst Center",
    detail: "Fabric design, site migrations and recovery, Day-N templates, large-scale manageability",
  },
  {
    name: "Identity Services Engine",
    detail: "Greenfield deployments, multi-node upgrades, posture, appliance and virtual platform moves",
  },
  {
    name: "Catalyst SD-WAN and Meraki",
    detail: "Proofs of value, legacy WAN migration planning, branch redesign",
  },
  {
    name: "ThousandEyes",
    detail: "Agent placement and test design so a fault is located in minutes instead of argued about for days",
  },
  {
    name: "Enterprise routing",
    detail: "EIGRP, BGP and FlexVPN redesigns migrated site by site with route-table parity checks",
  },
  {
    name: "Automation and AI",
    detail: "Python, Ansible and API tooling, and AI-assisted workflows for a delivery team",
  },
];

const outcomes = [
  {
    sector: "Federal",
    title: "A fabric site rebuilt in a weekend",
    body: "Brought into a stalled recovery after an SD-Access migration. Identified the underlying faults, rebuilt the fabric site from the ground up in a single weekend, and followed with knowledge transfer for operators and leadership.",
  },
  {
    sector: "Federal",
    title: "A migration designed not to repeat it",
    body: "Designed the next move: roughly 100 edge nodes to a new Catalyst Center cluster where backup and restore was not an option. Proved an in-place, single-window design in a lab with a rollback path that keeps the underlay up, then briefed the courses of action to command stakeholders, who selected it.",
  },
  {
    sector: "Regional bank",
    title: "A stalled SD-WAN evaluation recovered",
    body: "Stepped into a blocked Catalyst SD-WAN proof of value, traced the failures to routing loops and Layer 2 faults in the existing underlay, not the SD-WAN solution, and brought the data center head-ends and first branches online.",
  },
  {
    sector: "Regional bank",
    title: "Hours instead of days to isolate a fault",
    body: "Designed and deployed ThousandEyes across two data centers and headquarters where monitoring had been device-level only. When a carrier fiber cut left one data center flapping, the failing circuit was pinpointed immediately and the issue was resolved within hours.",
  },
  {
    sector: "Regional bank",
    title: "A routing redesign with no customer impact",
    body: "Replaced the WAN routing design with a single EIGRP named-mode domain over FlexVPN across two data centers, headquarters, branches and remote sites, migrating one site at a time with route-table parity checks.",
  },
  {
    sector: "State and education",
    title: "6,000 devices back under management",
    body: "Wrote triage, site-assignment and credential automation that returned roughly 6,000 devices to Catalyst Center management across three clusters on a statewide K-12 network, and stood up a greenfield ISE deployment alongside it.",
  },
];

const path = [
  {
    period: "2026 to present",
    role: "Senior Network Engineer, Consulting Services",
    org: "BlueAlly, embedded in Cisco Customer Experience delivery",
    notes: [
      "Cisco Red Badge consulting engineer for federal, state and education, and commercial customers across Hawaii and the Pacific",
      "Author high-level designs, methods of procedure and executive briefs, and lead the workshops where the decisions get made",
      "Automation and AI subject-matter expert for the Hawaii delivery team; built the reporting platform the team runs on",
    ],
  },
  {
    period: "2024 to 2026",
    role: "IT Specialist, then Network Operations Specialist, then Senior",
    org: "Avening Management and Technical Services, U.S. Marine Corps contract",
    notes: [
      "Ran and modernized the SD-Access base network across the Marine Corps installations in Hawaii, on classified and unclassified enclaves",
      "Led a lifecycle upgrade of Catalyst Center, ISE and more than 300 fabric devices without interrupting service",
      "Built an Ansible, Python and PowerShell pipeline that migrated DHCP for an entire site in one day",
    ],
  },
  {
    period: "2022 to 2023",
    role: "Operations Support Manager",
    org: "Hawaii Marine Animal Response",
    notes: [
      "Owned field data collection, reporting systems and user access for a marine animal rescue organization",
    ],
  },
  {
    period: "2020 to 2021",
    role: "Operations Specialist",
    org: "The Marine Mammal Center",
    notes: [
      "Built a geospatial tracking tool in R for marine mammal stranding locations",
    ],
  },
  {
    period: "2020",
    role: "B.S. Marine Sciences",
    org: "California Polytechnic State University, San Luis Obispo",
    notes: [],
  },
];

const certifications = [
  { name: "CCIE Enterprise Infrastructure", code: "Core exam passed, lab in progress", status: "In progress" },
  { name: "CCNP Enterprise", code: "Cisco Certified Network Professional", status: "Achieved", href: "/projects/ccnp-journey" },
  { name: "Cisco Certified Specialist: Enterprise Core", code: "350-401 ENCOR", status: "Achieved", href: "/projects/ccnp-journey" },
  { name: "Cisco Certified DevNet Specialist", code: "300-435 ENAUTO, Enterprise Automation and Programmability", status: "Achieved", href: "/projects/ccnp-journey" },
  { name: "CCNA", code: "Cisco Certified Network Associate", status: "Achieved" },
  { name: "CompTIA Security+ CE", code: "Security", status: "Achieved" },
  { name: "Microsoft Certified: Azure Fundamentals", code: "AZ-900", status: "Achieved" },
];

const climbing = [
  "Sport projecting and redpoints: first 5.12a in 2023, Dragon Slayer (5.12d) in 2025, and Watchtower (5.13-) as the current project",
  "Multipitch trad and big-wall days, including Freeblast on El Capitan and Time Wave Zero in Mexico",
  "Bouldering and gym community days",
  "Climbing photography and filmmaking",
];

const sectionHeading = "text-2xl font-bold text-gray-900 dark:text-white mb-6";
const card =
  "rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-5";
const linkButton =
  "flex items-center gap-2 rounded-lg border border-gray-200 dark:border-gray-800 px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:border-cyan-500/50 hover:text-cyan-500 dark:hover:text-cyan-400 transition-all";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      {/* Intro */}
      <section>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          About
        </h1>
        <div className="mt-6 space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
          <p>
            I&apos;m Michael Tillman, a Senior Network Engineer and Cisco Red Badge
            consulting engineer based in Hawaii. I work inside Cisco&apos;s Customer
            Experience delivery team, designing enterprise networks for federal,
            state and education, and commercial customers across Hawaii and the Pacific.
          </p>
          <p>
            My job is part engineering and part advice. I write the high-level and
            low-level designs, and I also lay out the options, the Cisco best practice
            behind each one, and the cost, risk and operational trade-offs, so the people
            who own the network can make a good decision and not just a technical one.
          </p>
          <p>
            I got here by solving hard operational problems first, on Marine Corps
            networks where an outage is not an abstraction. That is still how I work:
            every design I recommend is proven in a lab before it reaches a change
            window. My own lab,{" "}
            <Link
              href="/projects/tillynet-homelab"
              className="text-cyan-600 dark:text-cyan-400 hover:underline"
            >
              TillyNet
            </Link>
            , is where a lot of that rehearsal happens.
          </p>
        </div>
      </section>

      {/* What I do */}
      <section className="mt-16">
        <h2 className={sectionHeading}>What I work on</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {focusAreas.map((area) => (
            <div key={area.name} className={card}>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {area.name}
              </h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {area.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Outcomes */}
      <section className="mt-16">
        <h2 className={sectionHeading}>Selected outcomes</h2>
        <div className="grid gap-4">
          {outcomes.map((item) => (
            <div key={item.title} className={card}>
              <span className="text-xs font-medium uppercase tracking-wide text-cyan-600 dark:text-cyan-400">
                {item.sector}
              </span>
              <h3 className="mt-1 font-semibold text-gray-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Path */}
      <section className="mt-16">
        <h2 className={sectionHeading}>The path here</h2>
        <p className="mb-8 text-gray-600 dark:text-gray-400 leading-relaxed">
          I did not start in networking. I studied marine science and worked in marine
          animal rescue, where I kept ending up as the person who built the tools and
          fixed the systems. I followed that thread into IT, then network operations,
          then consulting.
        </p>
        <div className="space-y-8">
          {path.map((step) => (
            <div
              key={step.period + step.role}
              className="relative pl-8 border-l-2 border-cyan-500"
            >
              <div className="absolute -left-2.5 top-0 h-5 w-5 rounded-full bg-cyan-500 border-4 border-white dark:border-gray-950" />
              <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400">
                {step.period}
              </p>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {step.role}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{step.org}</p>
              {step.notes.length > 0 && (
                <ul className="mt-3 space-y-2">
                  {step.notes.map((note) => (
                    <li
                      key={note}
                      className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="mt-16">
        <h2 className={sectionHeading}>Certifications</h2>
        <div className="grid gap-4">
          {certifications.map((cert) => {
            const achieved = cert.status === "Achieved";
            const inner = (
              <>
                <Award className="h-8 w-8 text-cyan-500 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-cyan-500 transition-colors">
                      {cert.name}
                    </h3>
                    <span
                      className={
                        achieved
                          ? "inline-flex shrink-0 items-center gap-1 rounded-full bg-green-100 dark:bg-green-900/30 px-2.5 py-0.5 text-xs font-medium text-green-700 dark:text-green-300"
                          : "inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-100 dark:bg-amber-900/30 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-300"
                      }
                    >
                      {achieved ? (
                        <CheckCircle className="h-3 w-3" />
                      ) : (
                        <Clock className="h-3 w-3" />
                      )}
                      {cert.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                    {cert.code}
                  </p>
                </div>
              </>
            );
            return cert.href ? (
              <Link
                key={cert.name}
                href={cert.href}
                className={`group flex items-start gap-4 ${card} hover:border-cyan-500/50 transition-all`}
              >
                {inner}
              </Link>
            ) : (
              <div key={cert.name} className={`group flex items-start gap-4 ${card}`}>
                {inner}
              </div>
            );
          })}
        </div>
      </section>

      {/* Clearance */}
      <section className="mt-16">
        <h2 className={sectionHeading}>Clearance</h2>
        <div className={`flex items-start gap-4 ${card}`}>
          <Shield className="h-8 w-8 text-cyan-500 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              DoD Tier 3 Secret Clearance
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Active</p>
          </div>
        </div>
      </section>

      {/* Off the clock */}
      <section className="mt-16">
        <h2 className={`${sectionHeading} flex items-center gap-3`}>
          <Mountain className="h-6 w-6 text-cyan-500" />
          Off the clock
        </h2>
        <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
          <p>
            Climbing is the counterweight to everything else in my life. I was born and
            raised in Chicago, later lived in California and then Hawaii, and I started
            climbing in California in 2021 when one of my best friends from college
            taught me. That friend mentored me in how to climb, and also in what climbing
            can add to a life. When I moved to Hawaii in 2022 it became a central part
            of mine.
          </p>
          <p>
            What it gives me is presence. Moments with little room for error clear your
            mind. It is also friendship: belayers, photographers, partners, the whole
            crew, and sharing the stoke with them. In 2023 the loop closed a little when
            I took my day-one friends from Chicago to the Red River Gorge and taught them
            to climb outdoors.
          </p>
        </div>

        <h3 className="mt-8 font-semibold text-gray-900 dark:text-white">
          What I climb
        </h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-cyan-500">
          {climbing.map((item) => (
            <li
              key={item}
              className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed"
            >
              {item}
            </li>
          ))}
        </ul>

        <h3 className="mt-8 font-semibold text-gray-900 dark:text-white">
          What it has taught me
        </h3>
        <div className="mt-3 space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
          <p>
            Process over the send. Projecting a route taught me beta, patience, and how
            something that felt impossible turns into flow once every hand and foot is
            known. It taught me to learn from the past instead of running from it, to
            work through fear and lead head, and to savor the moments while I have them.
            The only one who can get in your way is yourself.
          </p>
          <p>
            It is the same way I approach a migration. Rehearse it until nothing in the
            change window is a surprise, respect the consequences, and trust the people
            on the other end of the rope.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-4">
          <a
            href="https://www.youtube.com/@michaeltillman77"
            target="_blank"
            rel="noopener noreferrer"
            className={linkButton}
          >
            <Youtube className="h-4 w-4" />
            Climbing films on YouTube
          </a>
        </div>
      </section>

      {/* Connect */}
      <section className="mt-16">
        <h2 className={sectionHeading}>Connect</h2>
        <div className="flex flex-wrap gap-4">
          <a
            href="https://github.com/michaeltilly"
            target="_blank"
            rel="noopener noreferrer"
            className={linkButton}
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/michaeltillman7/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkButton}
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
        </div>
      </section>
    </div>
  );
}
