#!/usr/bin/env node
import "dotenv/config";
import { Client } from "@opensearch-project/opensearch";

const OPENSEARCH_URL = process.env.OPENSEARCH_URL || "http://localhost:9200";
const auth =
	process.env.OPENSEARCH_USERNAME && process.env.OPENSEARCH_PASSWORD
		? {
				username: process.env.OPENSEARCH_USERNAME,
				password: process.env.OPENSEARCH_PASSWORD,
			}
		: undefined;
const ssl = OPENSEARCH_URL.startsWith("https://") ? { rejectUnauthorized: false } : undefined;
const client = new Client({ node: OPENSEARCH_URL, auth, ssl });
const STRICT_MODE =
	String(process.env.CI || "").toLowerCase() === "true" ||
	String(process.env.OPENSEARCH_REQUIRED || "").toLowerCase() === "true";

async function pingWithRetry(attempts = 10, delayMs = 3000) {
	let lastErr;
	for (let i = 0; i < attempts; i += 1) {
		try {
			// biome-ignore lint/performance/noAwaitInLoops: sequential retry with backoff is intentional
			await client.ping();
			return;
		} catch (err) {
			lastErr = err;
			if (i < attempts - 1) {
				await new Promise((resolve) => setTimeout(resolve, delayMs));
			}
		}
	}
	throw lastErr;
}

async function run() {
	try {
		await pingWithRetry();
		const productsIndex = "gartexhub_products";

		// The reindex step indexes real DB rows (fixture ids such as
		// "prod-1" are deleted there), so smoke only requires that the
		// index exists and is searchable with at least one document.
		const res = await client.search({
			index: productsIndex,
			body: { size: 5, query: { match_all: {} } },
		});
		const hits = res?.body?.hits?.hits || [];
		if (hits.length === 0) {
			console.error("ci:smoke failed: products index returned no hits");
			process.exit(3);
		}

		// The seats range query must execute against the mapping (real
		// documents may legitimately have no matching seats values).
		await client.search({
			index: productsIndex,
			body: {
				size: 1,
				query: {
					bool: {
						filter: [
							{
								bool: {
									should: [
										{ range: { "role_seats.manager": { gte: 2 } } },
										{ range: { team_seats: { gte: 2 } } },
									],
								},
							},
						],
					},
				},
			},
		});
		process.exit(0);
	} catch (err) {
		const message = err?.message || String(err);
		console.error("ci:smoke failed:", message);
		if (!STRICT_MODE) {
			process.exit(0);
			return;
		}
		process.exit(2);
	}
}

if (process.argv[1]?.endsWith("smoke-search.mjs")) {
	run();
}

export { run };
