import { createElement } from "react";
import {Font ,renderToBuffer , Document , Page , Text , View , StyleSheet} from "@react-pdf/renderer";
import path from "node:path";
import type { resumeFormat } from "./types";

const fontPath = (name: string) => path.join(process.cwd(), "public", "fonts", "Roboto-Regular.ttf");

Font.register({ family: "Noto Sans", src: fontPath("NotoSans-Regular.ttf") });
Font.register({ family: "Noto Sans Arabic", src: fontPath("NotoSansArabic-Regular.ttf") });
Font.register({ family: "Noto Sans Devanagari", src: fontPath("NotoSansDevanagari-Regular.ttf") });


const styles = StyleSheet.create({
  page: {
    paddingTop: 45,
    paddingBottom: 50,
    paddingHorizontal: 48,
    fontSize: 10,
    lineHeight: 1.6,
    color: "#1e293b",
    fontFamily: "Helvetica",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#312e81",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 9,
    color: "#64748b",
    marginBottom: 24,
  },

  section: {
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#312e81",
    marginBottom: 8,
    paddingBottom: 5,
    borderBottom: "1 solid #e2e8f0",
  },

  card: {
    marginBottom: 12,
    padding: 12,
    border: "1 solid #e2e8f0",
    borderRadius: 6,
  },

  summary: {
    fontSize: 10,
    lineHeight: 1.7,
    color: "#334155",
    textAlign: "justify",
  },

  experience: {
    fontSize: 9,
    lineHeight: 1.6,
    color: "#334155",
  },

  education: {
    fontSize: 9,
    lineHeight: 1.6,
    color: "#334155",
  },

  skillContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7,
    marginTop: 5,
  },

  skill: {
    fontSize: 9,
    color: "#3730a3",
    backgroundColor: "#eef2ff",
    paddingVertical: 5,
    paddingHorizontal: 9,
    borderRadius: 4,
    marginBottom: 5,
  },

  bullet: {
    fontSize: 9,
    lineHeight: 1.5,
    color: "#475569",
    marginBottom: 6,
    marginLeft: 8,
  },

  projectTitle: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#1e293b",
    marginBottom: 4,
  },

  achievement: {
    fontSize: 9,
    lineHeight: 1.5,
    color: "#475569",
    marginBottom: 6,
  },

  label: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#4f46e5",
    marginBottom: 6,
    textTransform: "uppercase",
  },

  footer: {
    position: "absolute",
    bottom: 22,
    left: 48,
    right: 48,
    fontSize: 8,
    color: "#94a3b8",
    textAlign: "center",
    borderTop: "1 solid #e2e8f0",
    paddingTop: 8,
  },
});

export async function generatePDf(resumeData: resumeFormat): Promise<Buffer> {

  const document = createElement(
  Document,
  {
    title: "Resume Analysis Report",
    author: "AI Resume Analyzer",
  },
  createElement(
    Page,
    {
      size: "A4",
      style: [styles.page, { fontFamily: "Noto Sans" }],
    },

    // Header
    createElement(
      Text,
      { style: styles.title },
      "Resume Analysis Report"
    ),

    createElement(
      Text,
      { style: styles.subtitle },
      "AI-Powered Candidate Profile & Career Overview"
    ),

    // Professional Summary
    createElement(
      View,
      { style: styles.section },
      createElement(
        Text,
        { style: styles.sectionTitle },
        "Professional Summary"
      ),
      createElement(
        Text,
        { style: styles.summary },
        resumeData.summary || "No professional summary available."
      )
    ),

    // Work Experience
    createElement(
      View,
      { style: styles.section },
      createElement(
        Text,
        { style: styles.sectionTitle },
        "Work Experience"
      ),
      createElement(
        Text,
        { style: styles.experience },
        resumeData.experience || "No work experience available."
      )
    ),

    // Education
    createElement(
      View,
      { style: styles.section },
      createElement(
        Text,
        { style: styles.sectionTitle },
        "Education"
      ),
      createElement(
        Text,
        { style: styles.education },
        resumeData.education || "No education details available."
      )
    ),

    // Technical Skills
    createElement(
      View,
      { style: styles.section },
      createElement(
        Text,
        { style: styles.sectionTitle },
        "Technical Skills"
      ),

      createElement(
        View,
        { style: styles.skillContainer },
        ...(resumeData.skills || []).map((skill, index) =>
          createElement(
            Text,
            {
              key: `skill-${index}`,
              style: styles.skill,
            },
            skill
          )
        )
      )
    ),

    // Projects
    createElement(
      View,
      { style: styles.section },
      createElement(
        Text,
        { style: styles.sectionTitle },
        "Projects"
      ),

      ...(resumeData.Projects || []).map((project, index) =>
        createElement(
          Text,
          {
            key: `project-${index}`,
            style: styles.bullet,
          },
          `• ${project}`
        )
      )
    ),

    // Achievements
    createElement(
      View,
      { style: styles.section },
      createElement(
        Text,
        { style: styles.sectionTitle },
        "Achievements"
      ),

      ...(resumeData.Achievements || []).map((achievement, index) =>
        createElement(
          Text,
          {
            key: `achievement-${index}`,
            style: styles.achievement,
          },
          `• ${achievement}`
        )
      )
    ),

    // Footer
    createElement(
      Text,
      { style: styles.footer, fixed: true },
      "Generated by AI Resume Analyzer & Career Assistant"
    )
  )
);

  return renderToBuffer(document);
}
