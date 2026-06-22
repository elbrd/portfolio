import Section from "../components/Section";
import BodyText from "../components/text/BodyText";
import ItemTitle from "../components/text/ItemTitle";
import Label from "../components/text/Label";
import PageTitle from "../components/text/PageTitle";
import about from "../data/about";

const AboutPage = () => {
  return (
    <div className="flex flex-col justify-center gap-10">
      <PageTitle text={about.pageTitle} />
      {/* BAKGRUND */}
      <Section>
        <Label
          as="h2"
          text={about.sections[0].title}
          color="text-(--color-text-secondary)"
          uppercase
        />

        <div className="flex flex-col gap-4">
          <BodyText text={about.sections[0].paragraphs[0]} />
          <BodyText text={about.sections[0].paragraphs[1]} />
        </div>
      </Section>

      {/* ERFARENHET */}
      <Section>
        <Label
          as="h2"
          text={about.sections[1].title}
          color="text-(--color-text-secondary)"
          uppercase
        />
        {/* Fixa rendering med map istället */}
        <div className="flex flex-col gap-8">
          <article className="flex flex-col gap-2">
            <div className="flex flex-row gap-2">
              <ItemTitle text={about.sections[1].experiences[0].role} />
              <span className="text-base text-(--color-text-secondary) font-light">
                - {about.sections[1].experiences[0].company}
              </span>
              <span className="text-xs text-(--color-text-secondary) ml-auto">
                {about.sections[1].experiences[0].period}
              </span>
            </div>

            <BodyText text={about.sections[1].experiences[0].description} />
          </article>

          <article className="flex flex-col gap-2">
            <div className="flex flex-row gap-2">
              <ItemTitle text={about.sections[1].experiences[1].role} />
              <span className="text-base text-(--color-text-secondary) font-light">
                - {about.sections[1].experiences[1].company}
              </span>
              <span className="text-xs text-(--color-text-secondary) ml-auto">
                {about.sections[1].experiences[1].period}
              </span>
            </div>

            <BodyText text={about.sections[1].experiences[1].description} />
          </article>
        </div>
      </Section>
    </div>
  );
};

export default AboutPage;
