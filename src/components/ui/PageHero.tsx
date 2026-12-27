import Image from "next/image";
import Link from "next/link";
import { soft } from "@/lib/soft";

export function PageHero({
  image,
  media,
  alt = "",
  crumbs,
  title,
  lead,
  children,
  position,
  note,
  slim = false,
  crumbLabel = "Breadcrumb",
}: {
  crumbLabel?: string;
  image?: string;
  /** Shown in place of the picture, for example a film. */
  media?: React.ReactNode;
  alt?: string;
  crumbs: { href?: string; label: string }[];
  title: string;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  position?: string;
  /** One line under the picture saying what it is. */
  note?: string;
  /** A lower picture, and only a strip on phones and tablets, so what follows stays close to the top. */
  slim?: boolean;
}) {
  return (
    <section className="on-dark weave trim bg-brand text-band-text">
      <div className="container-x pt-6 pb-14 md:pb-20">
        <nav aria-label={crumbLabel} className="text-[0.9375rem] text-band-text-2">
          <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-2.5">
                {c.href ? (
                  <Link href={c.href} className="sweep hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white">
                    {c.label}
                  </span>
                )}
                {i < crumbs.length - 1 ? (
                  <span aria-hidden="true" className="text-band-muted">
                    /
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </nav>
        <div className={`mt-10 grid gap-10 md:mt-12 ${image || media ? "lg:grid-cols-12 lg:items-center lg:gap-14" : ""}`}>
          <div className={image || media ? "lg:col-span-7" : "max-w-[54rem]"}>
            <h1 className="h1">{soft(title)}</h1>
            {lead ? <div className="lead mt-6 max-w-[56ch] text-band-text-2">{lead}</div> : null}
            {children}
          </div>
          {media ? (
            <div className="lg:col-span-5">{media}</div>
          ) : image ? (
            <div className="lg:col-span-5">
              <div className={`relative overflow-hidden rounded-xl bg-brand-deep ${slim ? "aspect-[5/2] lg:aspect-[16/9]" : "aspect-[4/3]"}`}>
              <Image src={image} alt={alt} fill preload loading="eager" sizes="(min-width:1024px) 500px, 100vw" className="object-cover" style={{ objectPosition: position }} />
              </div>
              {note ? <p className="mt-3 text-[0.875rem] text-band-text-2">{note}</p> : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function SectionHead({ title, body, action, id }: { title: string; body?: React.ReactNode; action?: React.ReactNode; id?: string }) {
  return (
    <div className="max-w-[46rem]">
      <h2 id={id} className="h2 text-brand">
        {soft(title)}
      </h2>
      {body ? <div className="lead mt-4 text-text-2">{body}</div> : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
