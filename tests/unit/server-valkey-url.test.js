import { cacheGet, isValkeyConnected, parseValkeyUrl } from "../../server/utils/valkey.js";

describe("VALKEY_URL parsing", () => {
	test("rediss URL with credentials enables TLS and decodes them", () => {
		expect(parseValkeyUrl("rediss://default:p%40ss@valkey.example.com:17599")).toEqual({
			addresses: [{ host: "valkey.example.com", port: 17599 }],
			credentials: { username: "default", password: "p@ss" },
			useTLS: true,
		});
	});

	test("redis URL without credentials uses port 6379 and no TLS", () => {
		expect(parseValkeyUrl("redis://localhost:6379")).toEqual({
			addresses: [{ host: "localhost", port: 6379 }],
			credentials: undefined,
			useTLS: false,
		});
	});

	test("missing, empty and non-redis schemes are rejected", () => {
		expect(parseValkeyUrl("")).toBeNull();
		expect(parseValkeyUrl("http://localhost:6379")).toBeNull();
		expect(parseValkeyUrl(undefined)).toBeNull();
	});

	test("helpers fail open before initialisation", async () => {
		expect(isValkeyConnected()).toBe(false);
		expect(await cacheGet("x")).toBeNull();
	});
});
