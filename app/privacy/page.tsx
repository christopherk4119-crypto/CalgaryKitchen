import Breadcrumbs from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { mailHref, site, telHref } from "@/lib/site";
import PageSchema from "@/components/PageSchema";

const path = "/privacy";

export const metadata = buildMetadata({
  title: "Privacy Policy | Calgary Kitchen Remodeling",
  description:
    "Privacy policy for Calgary Kitchen Remodeling: what we collect through our estimate form, why, and how to ask us to delete it. Questions? (825) 454-7888.",
  path,
});

// NEEDS CONFIRMATION: plain-language policy written for this site's actual data flows. Have it reviewed if you add tracking or a CRM.
export default function PrivacyPage() {
  return (
    <section className="py-14 md:py-20">
      <div className="container-site max-w-3xl">
        <Breadcrumbs items={[{ name: "Privacy Policy", path }]} />
        <h1 className="mt-8 text-[clamp(2rem,1.4rem+2.4vw,3rem)] leading-[1.1] text-charcoal">Privacy Policy</h1>
        <div className="prose-site mt-8">
          <p>This privacy policy explains what {site.name} collects through this website and what we do with it.</p>
          <h2>What we collect</h2>
          <p>
            When you send our estimate form, we receive what you enter (name, phone, email, community, project details) and any
            photos you attach. We don&apos;t ask for more than we need to reply about your project.
          </p>
          <h2>How we use it</h2>
          <p>
            Only to contact you about your project and prepare an estimate. We don&apos;t sell or rent your information, and we
            don&apos;t add you to a mailing list.
          </p>
          <h2>Where it&apos;s stored</h2>
          <p>
            Form submissions are sent through Formspree, a form-handling service that emails them to us and keeps a copy so a
            request isn&apos;t lost if an email goes astray. Formspree stores data in the United States.
          </p>
          <h2>Analytics</h2>
          <p>
            If we use website analytics, it&apos;s to count visits and see which pages are useful. It isn&apos;t used to identify
            you personally.
          </p>
          <h2>Your choices</h2>
          <p>
            To see, correct or delete what we hold about you, email <a href={mailHref}>{site.email}</a> or call{" "}
            <a href={telHref}>{site.phone}</a>.
          </p>
          <p className="text-sm text-stone">Last updated: December 10, 2026.</p>
        </div>
      </div>
      <PageSchema path={path} name="Privacy Policy" description={metadata.description as string} />
    </section>
  );
}
