import Button from "../components/Button";
import Section from "../components/Section";
import BodyText from "../components/text/BodyText";
import ContentTitle from "../components/text/ContentTitle";
import Label from "../components/text/Label";
import PageTitle from "../components/text/PageTitle";
import SubLabel from "../components/text/SubLabel";
import about from "../data/about";

const AboutPage = () => {
  const paragraphs = about.sections[0].paragraphs;
  const experiences = about.sections[1].experiences;
  const skills = about.sections[2].skills;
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
            color="text-(--color-text-tertiary)"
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
            color="text-(--color-text-tertiary)"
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
                <ContentTitle text={experience.role} />

                <span className="text-base text-(--color-text-secondary) font-light">
                  - {experience.company}
                </span>

                <span className="text-xs text-(--color-text-tertiary) ml-0 md:ml-auto">
                  {experience.period}
                </span>
              </div>

              {experience.description.map((desc, index) => (
                <BodyText
                  key={index}
                  text={desc}
                  color="text-(--color-text-tertiary)"
                />
              ))}
            </article>
          ))}
        </div>
      </Section>

      {/* KOMPETENSER */}
      <Section>
        <div className="flex-1">
          <Label
            as="h2"
            text={about.sections[2].title}
            color="text-(--color-text-tertiary)"
            uppercase
          />
        </div>

        <div className="flex flex-col gap-8 flex-2">
          {skills.map((skill) => (
            <article key={skill.area} className="flex flex-col gap-2">
              <SubLabel text={skill.area} />

              <BodyText
                text={skill.description}
                color="text-(--color-text-secondary)"
              />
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
            color="text-(--color-text-tertiary)"
            uppercase
          />
        </div>

        <div className="flex flex-col gap-8 flex-2">
          <BodyText
            text={about.sections[3].description}
            color="text-(--color-text-secondary)"
          />

          <ul className="flex flex-col gap-2">
            {links.map((link) => (
              <li
                key={link.site}
                className="grid grid-cols-[100px_1fr] items-baseline"
              >
                <h3 className="text-xs text-(--color-text-secondary) tracking-wider uppercase">
                  {link.site}
                </h3>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  <Button text={link.linktext} />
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
