import Herobanner from "@/app/components/shared/hero-banner";
import { getProjectsBySlug } from "@/lib/markdown";
import markdownToHtml from "@/lib/markdownToHtml";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostSlugs } from "@/lib/markdown";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSlugs().map((f) => ({ slug: f.replace(/\.mdx$/, "") }));
}

const stripHtml = (v?: string) => (v ? v.replace(/<[^>]*>/g, "") : v);

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;

  const project = getProjectsBySlug(slug, [
    "title",
    "ScopeOfWork",
    "industry",
    "year",
    "website",
    "description",
    "coverImage",
    "gallery",
    "content",
  ]);

  const siteName = process.env.SITE_NAME || "Creative Hola";
  const authorName = process.env.AUTHOR_NAME || "Creative Hola";

  if (project) {
    const metadata = {
      title: { absolute: `${project.title || "Proyecto"} | Caso de éxito | ${siteName}` },
      alternates: { canonical: `/projects/${slug}` },
      description:
        stripHtml(project.description) ||
        `Proyecto de SEO realizado por ${siteName} en Palma de Mallorca`,
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
      openGraph: {
        title: `${project.title} | ${siteName}`,
        description: stripHtml(project.description),
        images: [project.coverImage],
        type: "website",
        locale: "es_ES",
      },
    };

    return metadata;
  } else {
    return {
      title: "No encontrado | Creative Hola",
      description: "No se ha encontrado ningún proyecto",
      author: authorName,
      robots: {
        index: false,
        follow: false,
        nocache: false,
        googleBot: {
          index: false,
          follow: false,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
    };
  }
}

export default async function Post({ params }: Props) {
  const { slug } = await params;
  const project = getProjectsBySlug(slug, [
    "title",
    "ScopeOfWork",
    "industry",
    "year",
    "website",
    "description",
    "coverImage",
    "gallery",
    "content",
  ]);
  if (!project) notFound();

  const content = await markdownToHtml(project.content || "");

  return (
    <>
      <article itemScope itemType='https://schema.org/CreativeWork'>
        <section>
          <div>
            <Herobanner
              bannerimage={project.coverImage}
              heading={project.title}
              desc={project.description}
            />
          </div>
          <div className=''>
            <div className='container'>
              <div className='flex flex-col gap-12 md:gap-24 py-20 xl:py-40'>
                <div className='flex flex-col gap-10'>
                  <nav aria-label='Navegación de proyectos'>
                    <Link
                      href='/projects'
                      className='group flex gap-3 items-center w-fit bg-primary hover:bg-secondary rounded-full transition-all duration-500 ease-in-out'
                      aria-label='Volver a proyectos'
                    >
                      <Image
                        src={"/images/Icon/back-btn.svg"}
                        alt=''
                        width={42}
                        height={42}
                        className='group-hover:translate-x-16.5 transform transition-transform duration-500 ease-in-out'
                        aria-hidden='true'
                      />
                      <span className='pr-4 text-lg font-bold text-secondary group-hover:text-white group-hover:-translate-x-10 transform transition-transform duration-500 ease-in-out'>
                        Volver
                      </span>
                    </Link>
                  </nav>
                  <div className='flex flex-col md:flex-row gap-5 lg:gap-10'>
                    <div className='flex flex-col gap-2 border-b md:border-b-0 md:border-r border-secondary/12 pb-5 md:pr-5 lg:pr-10'>
                      <span className='text-base text-secondary/70'>
                        Alcance del trabajo
                      </span>
                      <p className='font-medium' itemProp='keywords'>
                        {project.ScopeOfWork?.join(", ")}
                      </p>
                    </div>
                    <div className='flex flex-col gap-2 border-b md:border-b-0 md:border-r border-secondary/12 pb-5 md:pr-5 lg:pr-10'>
                      <span className='text-base text-secondary/70'>
                        Industria
                      </span>
                      <p className='font-medium' itemProp='industry'>
                        {project.industry}
                      </p>
                    </div>
                    <div className='flex flex-col gap-2 border-b md:border-b-0 md:border-r border-secondary/12 pb-5 md:pr-5 lg:pr-10'>
                      <span className='text-base text-secondary/70'>
                        Año
                      </span>
                      <p className='font-medium'>
                        <time itemProp='datePublished'>{project.year}</time>
                      </p>
                    </div>
                    <div className='flex flex-col gap-2'>
                      <span className='text-base text-secondary/70'>
                        Sitio web
                      </span>
                      <p className='font-medium'>
                        <a
                          href={
                            /^https?:\/\//.test(project.website)
                              ? project.website
                              : `https://${project.website}`
                          }
                          target='_blank'
                          rel='noopener noreferrer'
                          className='hover:text-primary transition-colors'
                          itemProp='url'
                        >
                          {String(project.website).replace(/^https?:\/\//, "")}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <div className='flex flex-col xl:flex xl:flex-row items-start gap-8'>
                    <div className='flex items-center gap-4 md:gap-8 w-full max-w-xl'>
                      <h2 className='text-4xl lg:text-5xl xl:text-56'>
                        Descripción
                      </h2>
                    </div>
                    <div className='flex flex-col gap-11'>
                      <div
                        className='project-descp flex flex-col gap-5'
                        itemProp='description'
                      >
                        <div
                          dangerouslySetInnerHTML={{ __html: content }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className='grid gap-8'
                  role='list'
                  aria-label='Galería de imágenes del proyecto'
                >
                  {(project.gallery ?? []).map((image: string, index: number) =>
                    index === 0 ? (
                      <figure
                        key={index}
                        className='col-span-2'
                        role='listitem'
                      >
                        <Image
                          src={image}
                          alt={`${project.title} - Imagen principal del proyecto SEO`}
                          width={1600}
                          height={750}
                          className='w-full h-full object-cover'
                          itemProp='image'
                          priority
                        />
                      </figure>
                    ) : (
                      <figure
                        key={index}
                        className='col-span-2 md:col-span-1'
                        role='listitem'
                      >
                        <Image
                          src={image}
                          alt={`${project.title} - Imagen ${
                            index + 1
                          } del proyecto`}
                          width={805}
                          height={750}
                          className='w-full h-full object-cover'
                          itemProp='image'
                        />
                      </figure>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
