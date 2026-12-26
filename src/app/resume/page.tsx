import type { Metadata } from "next";
import { ResumeView } from "@/components/resume-view";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Print-ready ATS resume of Lucky Chelani — Flutter Developer, Team Lead at Vet Axis, Intern at 2xCabs, 2× Hackathon Winner, and pub.dev publisher.",
};

export default function ResumePage() {
  return <ResumeView />;
}
