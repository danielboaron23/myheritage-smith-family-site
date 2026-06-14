import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { ChooseIndividual } from "@/components/sections/tribute/ChooseIndividual";

export const metadata: Metadata = {
  title: "Create a Tribute Reel — MyHeritage",
  description: "Choose whose Tribute Reel you'd like to create.",
};

// Figma "Choose individual - MH users 03" (0:19873) — the step shown after
// pressing "Create Tribute Reel" on the Tribute Reel landing page.
export default function CreateTributeReelPage() {
  return (
    <>
      <Header activeNav="Photos" />
      <ChooseIndividual />
    </>
  );
}
