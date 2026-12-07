import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Strengths } from "@/components/sections/Strengths";
import { Works } from "@/components/sections/Works";
import { Skills } from "@/components/sections/Skills";
import { Approach } from "@/components/sections/Approach";
import { Links } from "@/components/sections/Links";

/** トップページ。セクションの並び順はここで変える */
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Strengths />
      <Works />
      <Skills />
      <Approach />
      <Links />
    </>
  );
}
