// Shared profile content used by the homepage and the About page.

export const focusAreas = [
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

export const outcomes = [
  {
    title: "A production network rebuilt in a weekend",
    body: "Brought into a stalled recovery after an SD-Access migration. Found the underlying faults, rebuilt the fabric from the ground up in a single weekend, and followed with knowledge transfer for operators and leadership.",
  },
  {
    title: "A migration designed so it could not repeat",
    body: "Designed a large fabric migration to a new Catalyst Center cluster where backup and restore was not an option. Proved an in-place, single-window design in a lab, with a rollback path that keeps the network up, then briefed the options to decision makers, who selected it.",
  },
  {
    title: "A stalled evaluation recovered",
    body: "Stepped into a blocked SD-WAN proof of value, traced the failures to the existing underlay and not the new solution, and brought the first sites online.",
  },
  {
    title: "Hours instead of days to isolate a fault",
    body: "Designed and deployed ThousandEyes where visibility had been device-level only. When a carrier circuit began failing, the fault was pinpointed immediately and resolved within hours.",
  },
  {
    title: "A routing redesign with no user impact",
    body: "Replaced an enterprise WAN routing design across data centers, headquarters and remote sites, migrating one site at a time with route-table parity checks at every step.",
  },
  {
    title: "Thousands of devices back under management",
    body: "Wrote automation that returned thousands of unmanaged devices to Catalyst Center across multiple clusters, and stood up a new ISE deployment alongside it.",
  },
];
