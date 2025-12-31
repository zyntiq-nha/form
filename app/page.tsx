
import ClientHome from "./components/ClientHome";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Zyntiq | Master Industry-Ready Skills",
  description: "Learn practical, job-oriented courses designed for real-world success with Zyntiq.",
};

export default function Home() {
  return <ClientHome />;
}
