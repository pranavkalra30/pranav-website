import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

const jobs = [
  {
    title: "Data Science Consultant (MMA Capstone)",
    company: "Club Piscine",
    location: "Toronto, ON (Remote)",
    period: "Sept 2025 – June 2026",
    color: "#09130e",
    accent: "#c82e7b",
    bullets: [
      "Worked directly with a retail client's stakeholders to frame their planning needs as a forecasting problem, and delivered a weekly demand forecasting solution covering 27 stores and 11 product divisions.",
      "Cleaned and validated sales, holiday and weather data in Python and SQL, then built LightGBM models segmented by sales volume, reaching a weighted MAPE of 18.6% on a 26-week holdout versus about 50% for a seasonal naive baseline.",
      "Used error analysis to cut high-error product groups from 166 to 38, and reported accuracy by division so the client could see where forecasts were most and least reliable.",
      "Validated results with walk-forward cross-validation, presented recommendations in plain language and wrote documentation for the client. Teammates built the API service and Power BI delivery.",
    ],
    tags: [
      "Python",
      "SQL",
      "LightGBM",
      "Time Series Forecasting",
      "Walk-Forward Validation",
    ],
  },
  {
    title: "Independent Property Portfolio Manager",
    company: "Self-Employed",
    location: "Toronto, ON",
    period: "Feb 2022 – Present",
    color: "#1a3a2a",
    accent: "#53b374",
    bullets: [
      "Manage furnished rental properties (30+ day stays) independently, using market trend analysis to set prices and improve listing visibility.",
      "Keep accurate financial records for the properties.",
    ],
    tags: ["Market Research", "Pricing", "Analytics"],
  },
  {
    title: "Software Developer",
    company: "Xpressphone",
    location: "Toronto, ON · Part-time, early-stage startup",
    period: "Mar 2020 – Apr 2022",
    color: "#0d2a45",
    accent: "#4da6e8",
    bullets: [
      "Built the frontend of the company website in ReactJS from the founders' requirements, for a startup that simplifies cell phone plan comparisons.",
      "Tested and debugged front-end issues and helped deploy the site, using Git throughout.",
    ],
    tags: ["ReactJS", "JavaScript", "Frontend"],
  },
  {
    title: "Software Developer",
    company: "Tata Consultancy Services",
    location: "Toronto, ON",
    period: "Sept 2018 – Nov 2021",
    color: "#2a1a0d",
    accent: "#e8934d",
    bullets: [
      "Built and maintained secure web and mobile banking applications for a major Canadian bank using ReactJS and TypeScript, under enterprise security and governance standards.",
      "Developed reusable components and implemented responsive design aligned with accessibility standards.",
      "Integrated front ends with backend REST APIs in a cross-functional Agile/Scrum team.",
      "Improved UI rendering and load performance using profiling tools.",
    ],
    tags: ["ReactJS", "TypeScript", "React Native", "Accessibility", "Mobile"],
  },
];

const JobCard = ({ job, index }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      style={{ width: "100%" }}
    >
      <Card
        onClick={() => setExpanded((e) => !e)}
        sx={{
          backgroundColor: job.color,
          border: `1px solid ${job.accent}33`,
          borderLeft: `4px solid ${job.accent}`,
          borderRadius: "16px",
          cursor: "pointer",
          transition: "box-shadow 0.2s, transform 0.2s",
          "&:hover": {
            boxShadow: `0 4px 24px ${job.accent}33`,
            transform: "translateY(-2px)",
          },
          mb: 2,
        }}
      >
        <CardContent sx={{ p: { xs: 2, md: 3 } }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              flexWrap: "wrap",
              gap: 1,
            }}
          >
            <Box sx={{ textAlign: "left" }}>
              <Typography
                variant="h6"
                sx={{ color: "white", fontWeight: 700, lineHeight: 1.3 }}
              >
                {job.title}
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{ color: job.accent, fontWeight: 600 }}
              >
                {job.company}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "rgba(255,255,255,0.45)", mt: 0.3 }}
              >
                {job.location}
              </Typography>
            </Box>
            <Chip
              label={job.period}
              size="small"
              sx={{
                backgroundColor: `${job.accent}22`,
                color: job.accent,
                fontWeight: 600,
                border: `1px solid ${job.accent}55`,
              }}
            />
          </Box>

          {/* Expandable bullets */}
          <motion.div
            initial={false}
            animate={{
              height: expanded ? "auto" : 0,
              opacity: expanded ? 1 : 0,
            }}
            transition={{ duration: 0.3 }}
            style={{ overflow: "hidden" }}
          >
            <Box component="ul" sx={{ pl: 2, mt: 2, mb: 1, textAlign: "left" }}>
              {job.bullets.map((b, i) => (
                <Typography
                  component="li"
                  key={i}
                  variant="body2"
                  sx={{
                    color: "rgba(255,255,255,0.75)",
                    mb: 0.8,
                    lineHeight: 1.7,
                    textAlign: "left",
                  }}
                >
                  {b}
                </Typography>
              ))}
            </Box>
          </motion.div>

          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 0.8,
              mt: expanded ? 1 : 2,
            }}
          >
            {job.tags.map((tag) => (
              <Chip
                key={tag}
                label={tag}
                size="small"
                sx={{
                  backgroundColor: "rgba(255,255,255,0.07)",
                  color: "rgba(255,255,255,0.6)",
                  fontSize: "11px",
                }}
              />
            ))}
          </Box>

          <Typography
            variant="caption"
            sx={{
              color: "rgba(255,255,255,0.45)",
              mt: 1,
              display: "block",
              textAlign: "left",
            }}
          >
            {expanded ? "▲ Show less" : "▼ Show details"}
          </Typography>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const WorkExperience = () => {
  return (
    <Box sx={{ padding: "20px" }}>
      <Box
        sx={{
          backgroundColor: "#151619",
          borderRadius: "20px",
          padding: { xs: "20px 12px 32px", md: "20px 30px 40px" },
        }}
      >
        <Typography
          variant="h4"
          sx={{ color: "white", fontWeight: 700, mb: 1 }}
        >
          Work Experience
        </Typography>

        <Box
          sx={{
            maxWidth: 780,
            margin: "24px auto 0",
          }}
        >
          {jobs.map((job, i) => (
            <JobCard key={job.company} job={job} index={i} />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default WorkExperience;
