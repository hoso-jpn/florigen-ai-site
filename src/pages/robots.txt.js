import { buildRobots } from "../lib/seo-files.mjs";
import { SITE_PUBLIC, SITE_URL } from "../lib/site-mode.mjs";

export async function getServerSideProps({ res }) {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.end(buildRobots(SITE_URL, SITE_PUBLIC));
  return { props: {} };
}

export default function Robots() {
  return null;
}
