import { logger } from "./logger.js";

let client = null;
let secondsUnit = null;
let isConnected = false;

/** Translate a redis:// or rediss:// URL into GLIDE client options. */
export function parseValkeyUrl(raw) {
	if (typeof raw !== "string" || !raw.trim()) return null;
	try {
		const url = new URL(raw.trim());
		if (!url.hostname || !["redis:", "rediss:"].includes(url.protocol)) return null;
		const credentials =
			url.username || url.password
				? {
						username: decodeURIComponent(url.username) || "default",
						password: decodeURIComponent(url.password),
					}
				: undefined;
		return {
			addresses: [{ host: url.hostname, port: Number(url.port) || 6379 }],
			credentials,
			useTLS: url.protocol === "rediss:",
		};
	} catch {
		return null;
	}
}

export async function initValkey() {
	const options = parseValkeyUrl(process.env.VALKEY_URL);
	if (!options) {
		logger.warn("[valkey] VALKEY_URL not set or invalid - caching disabled");
		return null;
	}
	try {
		const { GlideClient, TimeUnit } = await import("@valkey/valkey-glide");
		client = await GlideClient.createClient(options);
		secondsUnit = TimeUnit.Seconds;
		isConnected = true;
		logger.info("[valkey] Connected to Valkey");
		return client;
	} catch (err) {
		logger.error("[valkey] Failed to connect:", err);
		client = null;
		secondsUnit = null;
		isConnected = false;
		return null;
	}
}

export function getValkeyClient() {
	return client;
}

export function isValkeyConnected() {
	return isConnected && Boolean(client);
}

export async function cacheGet(key) {
	if (!isValkeyConnected()) return null;
	try {
		const value = await client.get(key);
		return value ? JSON.parse(value) : null;
	} catch (err) {
		logger.error("[valkey] cacheGet error:", err);
		return null;
	}
}

export async function cacheSet(key, value, ttlSeconds = 3600) {
	if (!isValkeyConnected()) return false;
	try {
		await client.set(key, JSON.stringify(value), {
			expiry: { type: secondsUnit, count: ttlSeconds },
		});
		return true;
	} catch (err) {
		logger.error("[valkey] cacheSet error:", err);
		return false;
	}
}

export async function cacheDelete(key) {
	if (!isValkeyConnected()) return false;
	try {
		await client.del([key]);
		return true;
	} catch (err) {
		logger.error("[valkey] cacheDelete error:", err);
		return false;
	}
}

export async function cacheInvalidatePattern(pattern) {
	if (!isValkeyConnected()) return false;
	try {
		const keys = [];
		let cursor = "0";
		do {
			const [next, found] = await client.scan(cursor, { match: pattern, count: 100 });
			cursor = String(next);
			keys.push(...found);
		} while (cursor !== "0");
		if (keys.length > 0) await client.del(keys);
		return true;
	} catch (err) {
		logger.error("[valkey] cacheInvalidatePattern error:", err);
		return false;
	}
}

export async function closeValkey() {
	if (client) {
		await client.close();
		client = null;
		secondsUnit = null;
		isConnected = false;
	}
}
