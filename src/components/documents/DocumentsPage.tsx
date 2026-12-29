"use client";

import { useEffect, useState } from "react";
import {
  dmMono,
  gilroyBold,
  gilroyMedium,
  gilroySemiBold,
  interRegular,
} from "../hero/fonts";
import { Corners } from "../shared/Corners";
import { GreenCtaCorners } from "../shared/GreenCtaCorners";
import {
  DOCUMENTS_PROFILE_KEY,
  DOCUMENTS_SUBMITTED_KEY,
  DocumentsAccessModal,
  type DocumentsUserProfile,
} from "./DocumentsAccessModal";
import {
  PROJECT_DOCUMENTS,
  type DocumentFormat,
  type DocumentItem,
} from "./documents-data";

type FilterType = "ALL" | DocumentFormat;

const GREEN_CTA_SHADOW =
  "shadow-[0px_42px_107px_0px_rgba(69,196,24,0.2),0px_24.721px_32.257px_0px_rgba(83,216,36,0.15),0px_10.268px_13.398px_0px_rgba(83,216,36,0.15),0px_3.714px_4.846px_0px_rgba(83,216,36,0.1)]";

export function DocumentsPage() {
  const [filter, setFilter] = useState<FilterType>("ALL");
  const [hasAccess, setHasAccess] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const alreadySubmitted = localStorage.getItem(DOCUMENTS_SUBMITTED_KEY);
    if (alreadySubmitted) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHasAccess(true);
      setModalOpen(false);
    } else {
      setHasAccess(false);
      setModalOpen(true);
    }
  }, []);

  const handleUnlocked = () => {
    setHasAccess(true);
    setModalOpen(false);
  };

  const filteredDocs =
    filter === "ALL"
      ? PROJECT_DOCUMENTS
      : PROJECT_DOCUMENTS.filter((doc) => doc.format === filter);

  const pdfCount = PROJECT_DOCUMENTS.filter((d) => d.format === "PDF").length;
  const zipCount = PROJECT_DOCUMENTS.filter((d) => d.format === "ZIP").length;

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-black text-white">
      <div
        aria-hidden={!hasAccess}
        className={`mx-auto flex w-full max-w-[1040px] flex-col px-[16px] pt-[36px] pb-[72px] transition-all duration-300 sm:px-[24px] sm:pt-[56px] md:px-[40px] md:pt-[72px] md:pb-[96px] ${
          hasAccess ? "opacity-100" : "pointer-events-none select-none opacity-25 blur-[6px]"
        }`}
      >
        {/* Header */}
        <header className="flex flex-col items-start gap-[12px] sm:gap-[16px]">
          <span
            className={`${dmMono.className} text-[12px] leading-[16px] tracking-[0.08em] text-[#53d824] uppercase not-italic`}
          >
            [ Documents &amp; Downloads ]
          </span>

          <h1
            className={`${gilroyBold.className} text-[32px] leading-[38px] font-bold tracking-[-0.02em] text-white not-italic sm:text-[42px] sm:leading-[48px]`}
          >
            Technical Documents &amp; Resources
          </h1>

          <p
            className={`${interRegular.className} max-w-[620px] text-[14px] leading-[21px] text-[#a4a4a4] not-italic sm:text-[16px] sm:leading-[24px]`}
          >
            Browse and download all Ambient Scientific product briefs, whitepapers, case studies, documentation bundles, and SDK packages.
          </p>

          {/* Filter pills + quick form trigger */}
          <div className="mt-[8px] flex w-full flex-wrap items-center justify-between gap-[12px]">
            <div className="flex flex-wrap items-center gap-[8px]" role="tablist" aria-label="Filter documents by format">
              {(
                [
                  { id: "ALL", label: `All (${PROJECT_DOCUMENTS.length})` },
                  { id: "PDF", label: `PDFs (${pdfCount})` },
                  { id: "ZIP", label: `ZIP Archives (${zipCount})` },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`${interRegular.className} h-[38px] cursor-pointer border-[0.5px] px-[14px] text-[13px] leading-[18px] transition-colors ${
                      active
                        ? "border-[#53d824] bg-[rgba(46,119,20,0.3)] text-[#a8ed90]"
                        : "border-[rgba(240,240,240,0.2)] bg-transparent text-[#b8b8b8] hover:border-[rgba(83,216,36,0.4)] hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className={`${interRegular.className} h-[38px] cursor-pointer border-[0.5px] border-[rgba(83,216,36,0.35)] bg-transparent px-[14px] text-[13px] text-[#a8ed90] transition-colors hover:border-[#53d824] hover:text-white`}
            >
              Update Details
            </button>
          </div>
        </header>

        {/* Document list */}
        <section
          aria-label="Available documents"
          className="mt-[28px] grid grid-cols-1 gap-[16px] md:mt-[36px] md:grid-cols-2 md:gap-[20px]"
        >
          {filteredDocs.map((doc) => (
            <DocumentCard key={doc.id} doc={doc} />
          ))}
        </section>
      </div>

      <DocumentsAccessModal isOpen={modalOpen} onUnlocked={handleUnlocked} />
    </main>
  );
}

function readStoredProfile(): DocumentsUserProfile | null {
  try {
    const raw = localStorage.getItem(DOCUMENTS_PROFILE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DocumentsUserProfile>;
    if (!parsed || typeof parsed !== "object") return null;
    return {
      firstName: typeof parsed.firstName === "string" ? parsed.firstName : "",
      lastName: typeof parsed.lastName === "string" ? parsed.lastName : "",
      email: typeof parsed.email === "string" ? parsed.email : "",
      company: typeof parsed.company === "string" ? parsed.company : undefined,
      notes: typeof parsed.notes === "string" ? parsed.notes : undefined,
    };
  } catch {
    return null;
  }
}

function DocumentCard({ doc }: { doc: DocumentItem }) {
  const isPdf = doc.format === "PDF";

  const handleDownloadClick = () => {
    const profile = readStoredProfile();
    void fetch("/api/documents-download", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        documentTitle: doc.title,
        documentFormat: doc.format,
        documentCategory: doc.category,
        documentSize: doc.size,
        documentUrl: doc.href,
        firstName: profile?.firstName,
        lastName: profile?.lastName,
        email: profile?.email,
        company: profile?.company,
        notes: profile?.notes,
      }),
    }).catch(() => {
      /* non-blocking telemetry/notification */
    });
  };

  return (
    <article className="relative flex flex-col justify-between gap-[18px] border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-[#0c0c0c] p-[20px] transition-colors hover:border-[rgba(83,216,36,0.45)] sm:p-[24px]">
      <Corners />

      <div className="flex flex-col gap-[10px]">
        <div className="flex flex-wrap items-center justify-between gap-[8px]">
          <div className="flex items-center gap-[8px]">
            <span
              className={`${dmMono.className} inline-flex items-center border-[0.5px] px-[8px] py-[3px] text-[11px] leading-[14px] uppercase ${
                isPdf
                  ? "border-[rgba(83,216,36,0.45)] bg-[rgba(46,119,20,0.22)] text-[#a8ed90]"
                  : "border-[rgba(240,240,240,0.3)] bg-white/5 text-white"
              }`}
            >
              {doc.format}
            </span>
            <span
              className={`${interRegular.className} text-[12px] leading-[16px] text-[#8a8a8a]`}
            >
              {doc.category}
            </span>
          </div>

          <span
            className={`${dmMono.className} text-[12px] leading-[16px] text-[#8a8a8a]`}
          >
            {doc.size}
          </span>
        </div>

        <h2
          className={`${gilroyMedium.className} text-[20px] leading-[26px] font-medium text-white not-italic`}
        >
          {doc.title}
        </h2>

        <p
          className={`${interRegular.className} text-[14px] leading-[21px] text-[#a4a4a4] not-italic`}
        >
          {doc.description}
        </p>
      </div>

      <a
        href={doc.href}
        target="_blank"
        rel="noopener noreferrer"
        download={doc.downloadName}
        onClick={handleDownloadClick}
        className={`${gilroySemiBold.className} relative flex h-[44px] w-full items-center justify-center gap-[8px] text-[13px] tracking-[0.04em] uppercase text-white transition-opacity hover:opacity-95 sm:w-[200px] ${GREEN_CTA_SHADOW}`}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 shadow-[inset_0px_1px_18px_0px_rgba(217,255,240,0.6)]"
        />
        <svg
          className="relative z-10 size-[16px] shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        <span className="relative z-10">
          {isPdf ? "Open PDF" : "Download ZIP"}
        </span>
        <GreenCtaCorners disableDots />
      </a>
    </article>
  );
}
