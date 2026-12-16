import projectsData from "../data/projects.js";
import { Navigate, NavLink, useParams } from "react-router-dom";

import Button from "../components/Button.jsx";
import Section from "../components/Section.jsx";
import BodyText from "../components/text/BodyText.jsx";
import Label from "../components/text/Label.jsx";
import PageTitle from "../components/text/PageTitle.jsx";
import SubLabel from "../components/text/SubLabel.jsx";
import ContentTitle from "../components/text/ContentTitle.jsx";
import SubTitle from "../components/text/SubTitle.jsx";
import Gallery from "../components/Gallery.jsx";
import { p } from "motion/react-client";

const ProjectDetailsPage = () => {
  const { slug } = useParams();
  const { projects } = projectsData;

  const project = projects.find((project) => project.slug === slug);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const overview = project.overview;
  const projectdesc = project.projectdesc;
  const process = project.process;
  const skills = project.skills;
  const result = project.result;
  const reflection = project.reflection;
  const gallery = project.gallery;

  return (
    <div className="flex flex-col gap-10 py-20">
      <NavLink to="/projects">
        <Button text="← Tillbaka" uppercase position="self-start" />
      </NavLink>

      <h1 className="text-4xl font-light tracking-wide">{project.title}</h1>

      {/* ÖVERSIKT */}
      <Section>
        <div className="flex flex-col flex-1">
          <Label as="h2" text={overview.title} />
        </div>

        <div className="flex flex-col flex-2">
          {overview.items.map((item) => (
            <article
              key={item.label}
              className="
                flex flex-row gap-4
                py-4
                border-t border-(--color-border)
                items-baseline
              "
            >
              <div className="flex-1">
                <SubLabel text={item.label} />
              </div>
              <span className="flex-3">
                <ContentTitle text={item.value} />
              </span>
            </article>
          ))}
        </div>
      </Section>

      {/* PROJEKTBESKRIVNING */}
      <Section>
        <div className="flex flex-col flex-1">
          <Label as="h2" text={projectdesc.title} />
        </div>

        <div className="flex flex-col flex-2 gap-10">
          {/* Sections */}
          {projectdesc.sections.map((section) => (
            <article key={section.title} className="flex flex-col gap-4">
              {/* Section Title */}
              <SubLabel text={section.title} />

              {/* Section Body */}
              {section.paragraphs && (
                <div className="flex flex-col gap-2">
                  {section.paragraphs.map((paragraph) => (
                    <BodyText
                      key={paragraph}
                      text={paragraph}
                      color="text-(--color-text-secondary)"
                    />
                  ))}
                </div>
              )}

              {/* Subsections */}
              {section.subsections && (
                <div className="flex flex-col gap-4">
                  {section.subsections.map((subsection) => (
                    <div key={subsection.title} className="flex flex-col gap-2">
                      <SubTitle text={subsection.title} />

                      {/* Regular Subsection */}
                      {subsection.paragraphs && (
                        <div className="flex flex-col gap-2">
                          {subsection.paragraphs.map((paragraph) => (
                            <BodyText
                              key={paragraph}
                              text={paragraph}
                              color="text-(--color-text-secondary)"
                            />
                          ))}
                        </div>
                      )}

                      {/* Responsibilities */}
                      {subsection.responsibilities && (
                        <div className="flex flex-col gap-4">
                          {subsection.responsibilities.map((item) => (
                            <div key={item.title} className="flex flex-col">
                              <ContentTitle text={item.title} />

                              <BodyText
                                text={item.description}
                                color="text-(--color-text-tertiary)"
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </Section>

      {/* ARBETSSÄTT */}
      {process && (
        <Section>
          <div className="flex flex-col flex-1">
            <Label as="h2" text={process.title} />
          </div>

          <article className="flex flex-col flex-2 gap-4">
            {/* Intro */}
            {process.paragraphs && (
              <div className="flex flex-col gap-2">
                {process.paragraphs.map((paragraph) => (
                  <BodyText
                    key={paragraph}
                    text={paragraph}
                    color="text-(--color-text-secondary)"
                  />
                ))}
              </div>
            )}

            {/* Sections */}
            {process.sections && (
              <div className="flex flex-col gap-4">
                {process.sections.map((section) => (
                  <div key={section.title} className="flex flex-col">
                    {/* Section Title */}
                    <ContentTitle text={section.title} />

                    {/* Section Description */}
                    <div className="flex flex-col gap-2">
                      {section.items.map((item) => (
                        <BodyText
                          key={item}
                          text={`• ${item}`}
                          color="text-(--color-text-tertiary)"
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </article>
        </Section>
      )}

      {/* KOMPETENSER */}
      {skills && (
        <Section>
          <div className="flex flex-col flex-1">
            <Label as="h2" text={skills.title} />
          </div>

          <article className="flex-2">
            <BodyText
              text={skills.items.join(" • ")}
              color="text-(--color-text-secondary)"
            />
          </article>
        </Section>
      )}

      {/* RESULTAT */}
      {result && (
        <Section>
          <div className="flex flex-col flex-1">
            <Label as="h2" text={result.title} />
          </div>

          <article className="flex flex-col flex-2 gap-2">
            {result.paragraphs.map((paragraph) => (
              <BodyText
                key={paragraph}
                text={paragraph}
                color="text-(--color-text-secondary)"
              />
            ))}

            {result.links && (
              <ul className="flex flex-col gap-2 mt-4">
                {result.links.map((link) => (
                  <li
                    key={link.site}
                    className="grid grid-cols-[100px_1fr] items-baseline"
                  >
                    <h3 className="text-xs text-(--color-text-secondary) tracking-wider uppercase">
                      {link.site}
                    </h3>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button text={link.linktext} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </article>
        </Section>
      )}

      {/* REFLEKTION */}
      {reflection && (
        <Section>
          <div className="flex flex-col flex-1">
            <Label as="h2" text={reflection.title} />
          </div>

          <article className="flex flex-col flex-2 gap-2">
            {reflection.paragraphs.map((paragraph) => (
              <BodyText
                key={paragraph}
                text={paragraph}
                color="text-(--color-text-secondary)"
              />
            ))}
          </article>
        </Section>
      )}

      {/* GALLERI */}
      {gallery && (
        <Section>
          <div className="flex flex-1">
            <Label as="h2" text={gallery.title} />
          </div>

          <article className="flex-2">
            <Gallery items={gallery.items} />
          </article>
        </Section>
      )}
    </div>
  );
};

export default ProjectDetailsPage;
