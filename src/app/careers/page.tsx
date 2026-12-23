import type { Metadata } from "next";
export const dynamic = "force-dynamic";

import { Careers } from "@/components/careers/Careers";
import { getSingleType, getCollection } from "@/lib/strapi";
import { buildMetadata, type SeoData } from "@/lib/seo";
import { pageShareMetadata } from "@/lib/og-metadata";

export async function generateMetadata(): Promise<Metadata> {
  let seo: SeoData | null = null;
  try {
    const data = await getSingleType<{ seo: SeoData | null }>(
      "careers-page",
      ["seo"]
    );
    seo = data?.seo ?? null;
  } catch {
    seo = null;
  }
  return { ...buildMetadata(seo, {
    title: "Careers",
    description:
      "Join Ambient Scientific to re-architect the physics of AI and build the fundamental compute substrate for the next generation of intelligence.",
  }), ...pageShareMetadata("/careers") };
}

export default async function CareersPage() {
  let data: any = null;
  try {
    data = await getSingleType<any>("careers-page", [
      "hero",
      { section: "best_work", nested: ["cards"] },
      "dna",
      { section: "open_roles" },
      "application_form",
      { section: "benefits", nested: ["cards"] },
      "bottom_cta",
      "seo",
    ]);

    const jobs = await getCollection<any>("jobs", "populate=*");

    if (data?.open_roles) {
      data.open_roles.fetchedJobs = jobs.map((job: any) => ({
        title: job.title,
        location: job.location?.name || "Unknown",
        apply_url: job.apply_url,
        category: job.category?.name || "Unknown",
        about_role: job.about_role || "",
        responsibilities: job.responsibilities || "",
        perks_benefits: job.perks_benefits || "",
      }));

      const categories = Array.from(new Set(data.open_roles.fetchedJobs.map((j: any) => j.category)));
      data.open_roles.fetchedCategories = categories.map(c => ({ name: c as string }));
    }
  } catch (err) {
    console.error("Error fetching careers data:", err);
  }
  
  return <Careers data={data} applicationForm={data?.application_form ?? null} />;
}
