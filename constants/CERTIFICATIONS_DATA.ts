import { StaticImageData } from "next/image";
import CcnaSrweImage from "@/public/certificates/ccna-srwe.jpg";
import CcnaEnsaImage from "@/public/certificates/ccna-ensa.jpg";
import HciaOpenEulerImage from "@/public/certificates/hcia-openeuler.jpg";
import anthropicCC101Image from "@/public/certificates/claude-academy-badge-claude-code-101.jpg";
import anthropicMCPImage from "@/public/certificates/claude-academy-badge-introduction-to-model-context-protocol.jpg";
import anthropicMCPAdvancedImage from "@/public/certificates/claude-academy-badge-model-context-protocol-advanced-topics.jpg";

type CertificationDataItem = {
  title: string;
  issued: string;
  // rendered from the certificate PDF, shown in the in-page viewer
  image: StaticImageData;
  // issuer logo in public/icons, shown on the certificate card
  logo: string;
  skills: string[];
};
type CertificationData = Record<string, CertificationDataItem>;

const CERTIFICATIONS_DATA: CertificationData = {
  anthropicCC101: {
    title: "Claude Code 101",
    logo: "/icons/anthropic.svg",
    issued: "Issued Oct 2026",
    image: anthropicCC101Image,
    skills: [
      "Claude Code",
      "Agentic Coding",
      "Context Management",
      "Custom Commands",
      "Hooks",
      "MCP Integration",
      "GitHub Workflows",
    ],
  },
  anthropicMcp: {
    title: "Introduction to Model Context Protocol",
    logo: "/icons/anthropic.svg",
    issued: "Issued Oct 2026",
    image: anthropicMCPImage,
    skills: [
      "Model Context Protocol",
      "MCP Servers & Clients",
      "Tools",
      "Resources",
      "Prompts",
      "Python SDK",
      "MCP Inspector",
    ],
  },
  anthropicMcpAdvanced: {
    title: "Model Context Protocol: Advanced Topics",
    logo: "/icons/anthropic.svg",
    issued: "Issued Oct 2026",
    image: anthropicMCPAdvancedImage,
    skills: [
      "Sampling",
      "Roots",
      "Notifications & Progress",
      "JSON-RPC",
      "stdio / Streamable HTTP",
      "Stateless Servers",
      "Production Deployment",
    ],
  },
  ccnaSrwe: {
    title: "CCNA - Switching, Routing, and Wireless Essentials",
    logo: "/icons/cisco.svg",
    issued: "Issued Aug 2026",
    image: CcnaSrweImage,
    skills: [
      "VLANs",
      "Inter-VLAN Routing",
      "STP",
      "EtherChannel",
      "DHCPv4 / DHCPv6",
      "FHRP / HSRP",
      "WLAN / WLC",
    ],
  },
  ccnaEnsa: {
    title: "CCNA - Enterprise Networking, Security, and Automation",
    logo: "/icons/cisco.svg",
    issued: "Issued Aug 2026",
    image: CcnaEnsaImage,
    skills: [
      "OSPFv2",
      "IPv4 ACLs",
      "NAT / PAT",
      "VPN & IPsec",
      "QoS",
      "Network Management",
      "SDN",
      "Virtualization",
    ],
  },
  hciaOpenEuler: {
    title: "HCIA - openEuler v1.0",
    logo: "/icons/huawei.svg",
    issued: "Issued May 2026",
    image: HciaOpenEulerImage,
    skills: [
      "Linux Administration",
      "Bash / Shell",
      "Users & Permissions",
      "DNF / RPM",
      "systemd",
      "LVM & File Systems",
    ],
  },
};
export default CERTIFICATIONS_DATA;
