import React from "react";
import { Body, Button, Container, Head, Html, Link, Preview, Section, Tailwind, Text } from "react-email";
import { Fonts } from "./fonts.jsx";
import { theme } from "./theme.js";

const buttonClass =
  "inline-block bg-white px-[20px] py-[12px] border border-solid border-button-border rounded-[8px] text-15 font-sans text-[#1F2222] no-underline";

export default function WeeklyDigest({ week = "2026-11-16", sections = [] }) {
  const total = sections.reduce((n, s) => n + s.jobs.length + (s.more ?? 0), 0);
  return (
    <Tailwind config={theme}>
      <Html>
        <Head>
          <Fonts />
        </Head>
        <Body className="bg-bg-2 m-0 p-0">
          <Preview>{total} new roles at the companies you follow</Preview>
          <Container className="mx-auto w-full max-w-[640px]">
            <Section className="bg-bg-3 px-6 pt-14 pb-14">
              <Section className="mx-auto max-w-[420px] text-center">
                <Text className="m-0 text-40 font-geist text-fg">New roles this week</Text>
                <Text className="m-0 mt-6 text-14 font-sans text-fg-2">
                  {`Week of ${week}: ${total} new roles that match your filters.`}
                </Text>
              </Section>

              {sections.map((section, idx) => (
                <Section
                  key={section.company}
                  className={`text-left ${idx === 0 ? "mt-12" : "mt-12 pt-12 border-0 border-t border-solid border-stroke"}`}
                >
                  <Text className="m-0 mb-4 text-22 font-sans text-fg">{section.company}</Text>
                  <Section className="bg-bg-4 px-5 py-3 rounded-[16px]">
                    {section.jobs.map((job, jobIdx) => (
                      <Section
                        key={job.id}
                        className={`py-3 ${jobIdx > 0 ? "border-0 border-t border-solid border-button-border" : ""}`}
                      >
                        <Link href={job.url} className="block text-15 font-sans text-fg no-underline">
                          {job.title}
                        </Link>
                        {job.location ? (
                          <Text className="m-0 mt-1 text-14 font-sans text-fg-3">{job.location}</Text>
                        ) : null}
                      </Section>
                    ))}
                  </Section>
                  {section.more ? (
                    <Section className="mt-6 text-center">
                      <Text className="m-0 text-14 font-sans text-fg-3">Plus {section.more} more.</Text>
                      {section.boardUrl ? (
                        <Section className="mt-4">
                          <Button href={section.boardUrl} className={buttonClass}>
                            {`See all roles at ${section.company} →`}
                          </Button>
                        </Section>
                      ) : null}
                    </Section>
                  ) : null}
                </Section>
              ))}
            </Section>

            <Section className="px-6 py-20 text-center">
              <Section className="mx-auto max-w-[320px]">
                <Text className="m-0 text-13 font-sans text-fg-2">
                  Job data from public job boards through Firecrawl Alexandria. Sent with Resend.
                </Text>
              </Section>
            </Section>
          </Container>
        </Body>
      </Html>
    </Tailwind>
  );
}

WeeklyDigest.PreviewProps = {
  week: "2026-11-16",
  sections: [
    {
      company: "Acme Inc",
      boardUrl: "https://example.com/acme/jobs",
      more: 4,
      jobs: [
        { id: "2", title: "Senior Frontend Engineer", location: "London", url: "https://example.com/jobs/2" },
        { id: "3", title: "Developer Advocate", location: "Remote, Europe", url: "https://example.com/jobs/3" },
        { id: "4", title: "Staff Platform Engineer", url: "https://example.com/jobs/4" },
      ],
    },
  ],
};
