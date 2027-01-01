import { Intro, TextLink } from "@/components/shared";
export default function Missing() {
  return (
    <Intro label="404" title="Page not found.">
      <TextLink href="/">Return home</TextLink>
    </Intro>
  );
}
