import { useEffect } from "react";
import projectsData from "../data/projects.js";
import Button from "../components/Button.jsx";
import { NavLink } from "react-router-dom";
import PageTitle from "../components/text/PageTitle.jsx";
import Section from "../components/Section.jsx";
import Label from "../components/text/Label.jsx";
import ItemTitle from "../components/text/ItemTitle.jsx";
import BodyText from "../components/text/BodyText.jsx";

const ProjectsPage = () => {
  const projects = projectsData.projects;

  return (
    <div className="flex flex-col gap-10 py-20">
      <PageTitle text={projectsData.pageTitle} />

      {projects.map((project) => (
        <Section key={project.title}>
          <div className="flex flex-col gap-2 flex-1">
            <Label
              text={project.year}
              color="text-(--color-text-secondary)"
              uppercase
            />
            <Label
              text={project.area}
              color="text-(--color-text-secondary)"
              uppercase
            />
          </div>

          <div className="flex flex-col gap-8 flex-2">
            <article className="flex flex-col gap-4">
              <ItemTitle text={project.title} />

              <BodyText text={project.summary} />

              <NavLink>
                <Button text="View Project" uppercase />
              </NavLink>
            </article>
          </div>
        </Section>
      ))}
    </div>
  );
};

export default ProjectsPage;
