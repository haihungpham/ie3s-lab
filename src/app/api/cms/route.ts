/* The server part of the website admin (/admin) and of the editing on the pages. The work is done in src/server. */
import { handle } from "@/server/cms.mjs";
import { disk, diskEnv } from "@/server/disk.mjs";

export const dynamic = "force-dynamic";

const answer = (request: Request): Promise<Response> =>
  process.env.NODE_ENV === "development" && !process.env.GITHUB_TOKEN
    ? handle(request, diskEnv(), disk)
    : handle(request, process.env, undefined);

export { answer as GET, answer as POST };
