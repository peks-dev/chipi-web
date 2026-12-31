import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Every page reads cookies, so all of them render on demand and there is
// nothing for an incremental cache to store. If a page becomes static with
// revalidation, add one: https://opennext.js.org/cloudflare/caching
export default defineCloudflareConfig();
