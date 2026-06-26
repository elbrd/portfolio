import { NavLink } from "react-router-dom";
import Button from "../components/Button.jsx";
import Section from "../components/Section.jsx";
import BodyText from "../components/text/BodyText.jsx";
import ItemTitle from "../components/text/ItemTitle.jsx";
import Label from "../components/text/Label.jsx";
import PageTitle from "../components/text/PageTitle.jsx";
import projectsData from "../data/projects.js";

const ProjectDetailsPage = () => {
  const project = projectsData.projects[0];
  const overview = project.overview;
  const projectdesc = project.projectdesc;

  return (
    <div className="flex flex-col gap-10 py-20">
      <NavLink to="/projects">
        <Button text="← Tillbaka" uppercase position="self-start" />
      </NavLink>

      <h1 className="text-4xl font-light tracking-wide">{project.title}</h1>

      {/* ÖVERSIKT */}
      <Section>
        <div className="flex flex-col flex-1">
          <Label
            as="h2"
            text={overview.title}
            color="text-(--color-text-secondary)"
            uppercase
          />
        </div>

        <div className="flex flex-col flex-2">
          {overview.items.map((item) => (
            <article
              key={item.label}
              className="
                flex flex-row gap-4
                py-4
                border-t border-(--color-border)
              "
            >
              <h3 className="flex-1 text-xs text-(--color-text-secondary) tracking-wider uppercase">
                {item.label}
              </h3>
              <span className="flex-3 text-xs text-(--color-text-primary) tracking-normal">
                {item.value}
              </span>
            </article>
          ))}
        </div>
      </Section>

      {/* PROJEKTBESKRIVNING */}
      <Section>
        <div className="flex flex-col flex-1">
          <Label
            as="h2"
            text={projectdesc.title}
            color="text-(--color-text-secondary)"
            uppercase
          />
        </div>

        <div className="flex flex-col flex-2 gap-8">
          {/* UNDERRUBRIKER */}
          {projectdesc.sections.map((section) => (
            <article key={section.title} className="flex flex-col gap-2">
              <h3 className="text-xs text-(--color-text-secondary) tracking-wider uppercase">
                {section.title}
              </h3>

              {section.paragraphs?.map((paragraph) => (
                <BodyText key={paragraph} text={paragraph} />
              ))}

              {section.responsibilities?.map((item) => (
                <div key={item.title}>
                  <span
                    className="        
                    text-base
                    text-(--color-text-secondary) 
                    font-normal
                    tracking-normal 
                    leading-6
                  "
                  >
                    {item.title}
                  </span>
                  <BodyText text={item.description} />
                </div>
              ))}
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
};

export default ProjectDetailsPage;
