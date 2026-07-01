import projectsData from "../data/projects.js";
import Button from "../components/Button.jsx";
import { NavLink } from "react-router-dom";
import PageTitle from "../components/text/PageTitle.jsx";
import Section from "../components/Section.jsx";
import Label from "../components/text/Label.jsx";
import BodyText from "../components/text/BodyText.jsx";
import ContentTitle from "../components/text/ContentTitle.jsx";
import SubLabel from "../components/text/SubLabel.jsx";

const ProjectsPage = () => {
  const { pageTitle, projects } = projectsData;

  return (
    <div className="flex flex-col gap-10 py-20">
      <PageTitle text={pageTitle} />

      {projects.map((project) => (
        <Section key={project.title}>
          <div className="flex flex-col gap-2 flex-1">
            <Label
              text={project.overview.items[0].value}
              color="text-(--color-text-tertiary)"
              uppercase
            />
            <Label
              text={project.overview.items[1].value}
              color="text-(--color-text-tertiary)"
              uppercase
            />
          </div>

          <div className="flex flex-col gap-8 flex-2">
            <article className="flex flex-col gap-4">
              <ContentTitle text={project.title} weight="font-medium" as="h2" />

              <div className="flex flex-col gap-2">
                {project.summary.map((paragraph) => (
                  <BodyText
                    key={paragraph}
                    text={paragraph}
                    color="text-(--color-text-secondary)"
                  />
                ))}
              </div>

              <NavLink to={`/projects/${project.slug}`}>
                <Button text="Visa projekt" uppercase />
              </NavLink>
            </article>
          </div>
        </Section>
      ))}
    </div>
  );
};

export default ProjectsPage;
