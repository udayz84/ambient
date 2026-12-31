export type DocumentFormat = "PDF" | "ZIP";

export type DocumentItem = {
  id: string;
  title: string;
  description: string;
  category: string;
  format: DocumentFormat;
  size: string;
  href: string;
  downloadName?: string;
};

export const PROJECT_DOCUMENTS: DocumentItem[] = [
  {
    id: "gpx10-pro-product-brief",
    title: "GPX10-Pro Product Brief",
    description:
      "Architecture overview, key specifications, power profiles, and target edge AI workloads for the GPX10-Pro.",
    category: "Product Brief",
    format: "PDF",
    size: "278 KB",
    href: "/GPX10-Pro-Product-Brief.pdf",
  },
  {
    id: "subconscious-ai-gpx10-pro",
    title: "Subconscious AI on GPX10-Pro",
    description:
      "Technical paper on always-on, ultra-low-power subconscious AI inference running on GPX10-Pro silicon.",
    category: "Whitepaper",
    format: "PDF",
    size: "5.3 MB",
    href: "/Ambient-Subconscious-AI-On-GPX10-Pro.pdf",
  },
  {
    id: "unique-architecture-whitepaper",
    title: "Ambient Unique Architecture Whitepaper",
    description:
      "Deep dive into Ambient Scientific's DigAn architecture, memory-compute efficiency, and benchmark methodology.",
    category: "Whitepaper",
    format: "PDF",
    size: "4.0 MB",
    href: "/whitepapers/Ambient-UniqueArchitecture-Whitepaper.pdf",
  },
  {
    id: "mai-case-study",
    title: "MAI Case Study",
    description:
      "Real-world deployment case study showcasing edge intelligence performance, latency, and power savings.",
    category: "Case Study",
    format: "PDF",
    size: "7.2 MB",
    href: "/case-studies/MAI-case-study.pdf",
  },
  {
    id: "technical-documents-zip",
    title: "Technical Documents Bundle",
    description:
      "Complete developer documentation package including datasheets, integration guides, and reference notes.",
    category: "Technical Docs",
    format: "ZIP",
    size: "19 MB",
    href: "/Technical-Documents-Ambient-Scientific.zip",
    downloadName: "Technical-Documents-Ambient-Scientific.zip",
  },
  {
    id: "technical-document-archive-zip",
    title: "Technical Document Archive",
    description:
      "Full downloadable archive of Ambient Scientific technical reference documentation.",
    category: "Technical Docs",
    format: "ZIP",
    size: "19 MB",
    href: "/technical_document%20Ambient%20Scientific.zip",
    downloadName: "technical_document Ambient Scientific.zip",
  },
  {
    id: "modelforge-sdk-zip",
    title: "ModelForge SDK v1.0.0",
    description:
      "Model compilation, quantization, and deployment SDK package for building and optimizing edge AI models.",
    category: "SDK",
    format: "ZIP",
    size: "1.55 GB",
    href: "https://ambientwebasset.blob.core.windows.net/website-assets/Model_Forge_1.0.0.zip",
    downloadName: "Model_Forge_1.0.0.zip",
  },
];
