import { StaticImageData } from "next/image";
import CcnaSrweImage from "@/public/certificates/ccna-srwe.jpg";
import CcnaEnsaImage from "@/public/certificates/ccna-ensa.jpg";
import HciaOpenEulerImage from "@/public/certificates/hcia-openeuler.jpg";

type CertificationDataItem = {
  title: string;
  issuer: string;
  issued: string;
  // rendered from the certificate PDF, shown in the in-page viewer
  image: StaticImageData;
  skills: string[];
};
type CertificationData = Record<string, CertificationDataItem>;

const CERTIFICATIONS_DATA: CertificationData = {
  ccnaSrwe: {
    title: "CCNA - Switching, Routing, and Wireless Essentials",
    issuer: "Cisco Networking Academy",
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
      "Switch Security",
      "IPv4 / IPv6 Static Routing",
    ],
  },
  ccnaEnsa: {
    title: "CCNA - Enterprise Networking, Security, and Automation",
    issuer: "Cisco Networking Academy",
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
      "Network Automation",
    ],
  },
  hciaOpenEuler: {
    title: "HCIA - openEuler v1.0",
    issuer: "Huawei ICT Academy",
    issued: "Issued May 2026",
    image: HciaOpenEulerImage,
    skills: [
      "openEuler",
      "Linux Administration",
      "Bash / Shell",
      "Users & Permissions",
      "DNF / RPM",
      "systemd",
      "LVM & File Systems",
      "Linux Networking",
    ],
  },
};
export default CERTIFICATIONS_DATA;
