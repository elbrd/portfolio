import Button from "../components/Button";
import Section from "../components/Section";
import BodyText from "../components/text/BodyText";
import ItemTitle from "../components/text/ItemTitle";
import Label from "../components/text/Label";
import PageTitle from "../components/text/PageTitle";
import about from "../data/about";

const AboutPage = () => {
  const paragraphs = about.sections[0].paragraphs;
  const experiences = about.sections[1].experiences;
  const technologies = about.sections[2].technologies;
  const links = about.sections[3].links;

  return (
    <div className="flex flex-col gap-10 py-20">
      <PageTitle text={about.pageTitle} />

      {/* BAKGRUND */}
      <Section>
        <div className="flex-1">
          <Label
            as="h2"
            text={about.sections[0].title}
            color="text-(--color-text-secondary)"
            uppercase
          />
        </div>

        <div className="flex flex-col gap-4 flex-2">
          {paragraphs.map((paragraph, index) => (
            <BodyText key={index} text={paragraph} />
          ))}
        </div>
      </Section>

      {/* ERFARENHET */}
      <Section>
        <div className="flex-1">
          <Label
            as="h2"
            text={about.sections[1].title}
            color="text-(--color-text-secondary)"
            uppercase
          />
        </div>

        <div className="flex flex-col gap-8 flex-2">
          {experiences.map((experience) => (
            <article
              key={`${experience.role}-${experience.company}`}
              className="flex flex-col gap-2"
            >
              <div className="flex flex-col md:flex-row gap-2 items-baseline">
                <ItemTitle text={experience.role} />

                <span className="text-base text-(--color-text-secondary) font-light">
                  - {experience.company}
                </span>

                <span className="text-xs text-(--color-text-secondary) ml-0 md:ml-auto">
                  {experience.period}
                </span>
              </div>

              <BodyText text={experience.description} />
            </article>
          ))}
        </div>
      </Section>

      {/* TECH STACK */}
      <Section>
        <div className="flex-1">
          <Label
            as="h2"
            text={about.sections[2].title}
            color="text-(--color-text-secondary)"
            uppercase
          />
        </div>

        <div className="flex flex-col gap-8 flex-2">
          {technologies.map((tech) => (
            <article key={tech.area} className="flex flex-col gap-2">
              <h3 className="text-xs text-(--color-text-secondary) tracking-wider uppercase">
                {tech.area}
              </h3>

              <BodyText text={tech.description} />
            </article>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <Section>
        <div className="flex-1">
          <Label
            as="h2"
            text={about.sections[3].title}
            color="text-(--color-text-secondary)"
            uppercase
          />
        </div>

        <div className="flex flex-col gap-8 flex-2">
          <BodyText text={about.sections[3].description} />

          <ul className="flex flex-col gap-2">
            {links.map((link) => (
              <li
                key={link.site}
                className="flex flex-row gap-8 items-baseline"
              >
                <h3 className="text-xs text-(--color-text-secondary) tracking-wider uppercase">
                  {link.site}
                </h3>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  <Button text={link.url} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </div>
  );
};

export default AboutPage;
