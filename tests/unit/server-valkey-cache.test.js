import { jest } from "@jest/globals";

// Stub GLIDE client recording calls; injected via a mocked @valkey/valkey-glide.
let stub;
const createClient = jest.fn(async () => stub);

jest.unstable_mockModule("@valkey/valkey-glide", () => ({
	GlideClient: { createClient },
	TimeUnit: { Seconds: "EX" },
}));

const {
	cacheGet,
	cacheSet,
	cacheDelete,
	cacheInvalidatePattern,
	closeValkey,
	initValkey,
	isValkeyConnected,
} = await import("../../server/utils/valkey.js");

function makeStub() {
	return {
		set: jest.fn(async () => {}),
		get: jest.fn(async () => null),
		del: jest.fn(async () => 1),
		scan: jest.fn(async () => ["0", []]),
		close: jest.fn(async () => {}),
	};
}

async function boot() {
	await initValkey();
}

const savedValkeyUrl = process.env.VALKEY_URL;

beforeEach(async () => {
	await closeValkey();
	jest.clearAllMocks();
	stub = makeStub();
	process.env.VALKEY_URL = "redis://localhost:6379";
});

afterAll(() => {
	if (savedValkeyUrl === undefined) {
		delete process.env.VALKEY_URL;
	} else {
		process.env.VALKEY_URL = savedValkeyUrl;
	}
});

describe("cacheSet", () => {
	test("passes JSON value with seconds expiry and returns true", async () => {
		await boot();
		await expect(cacheSet("k", { a: 1 }, 60)).resolves.toBe(true);
		expect(stub.set).toHaveBeenCalledWith("k", JSON.stringify({ a: 1 }), {
			expiry: { type: "EX", count: 60 },
		});
	});

	test("defaults ttl to 3600 when omitted", async () => {
		await boot();
		await expect(cacheSet("k", { a: 1 })).resolves.toBe(true);
		expect(stub.set).toHaveBeenCalledWith("k", JSON.stringify({ a: 1 }), {
			expiry: { type: "EX", count: 3600 },
		});
	});

	test("command rejection fails open", async () => {
		await boot();
		stub.set.mockRejectedValueOnce(new Error("x"));
		await expect(cacheSet("k", { a: 1 }, 60)).resolves.toBe(false);
	});
});

describe("cacheGet", () => {
	test("JSON-parses stored value", async () => {
		await boot();
		stub.get.mockResolvedValueOnce('"x"');
		await expect(cacheGet("k")).resolves.toBe("x");
		expect(stub.get).toHaveBeenCalledWith("k");
	});

	test("missing key returns null", async () => {
		await boot();
		stub.get.mockResolvedValueOnce(null);
		await expect(cacheGet("k")).resolves.toBeNull();
	});

	test('stored "null" string returns null', async () => {
		await boot();
		stub.get.mockResolvedValueOnce("null");
		await expect(cacheGet("k")).resolves.toBeNull();
	});

	test("command rejection fails open", async () => {
		await boot();
		stub.get.mockRejectedValueOnce(new Error("x"));
		await expect(cacheGet("k")).resolves.toBeNull();
	});
});

describe("cacheDelete", () => {
	test("deletes a one-key array and returns true", async () => {
		await boot();
		await expect(cacheDelete("k")).resolves.toBe(true);
		expect(stub.del).toHaveBeenCalledWith(["k"]);
	});

	test("command rejection fails open", async () => {
		await boot();
		stub.del.mockRejectedValueOnce(new Error("x"));
		await expect(cacheDelete("k")).resolves.toBe(false);
	});
});

describe("cacheInvalidatePattern", () => {
	test("scan cursor loop collects keys, deletes once, returns true", async () => {
		await boot();
		stub.scan.mockResolvedValueOnce(["5", ["a", "b"]]).mockResolvedValueOnce(["0", ["c"]]);
		await expect(cacheInvalidatePattern("ratelimit:*")).resolves.toBe(true);
		expect(stub.scan).toHaveBeenNthCalledWith(1, "0", { match: "ratelimit:*", count: 100 });
		expect(stub.scan).toHaveBeenNthCalledWith(2, "5", { match: "ratelimit:*", count: 100 });
		expect(stub.del).toHaveBeenCalledTimes(1);
		expect(stub.del).toHaveBeenCalledWith(["a", "b", "c"]);
	});

	test("empty match does not call del and returns true", async () => {
		await boot();
		stub.scan.mockResolvedValueOnce(["0", []]);
		await expect(cacheInvalidatePattern("ratelimit:*")).resolves.toBe(true);
		expect(stub.scan).toHaveBeenCalledWith("0", { match: "ratelimit:*", count: 100 });
		expect(stub.del).not.toHaveBeenCalled();
	});

	test("command rejection fails open", async () => {
		await boot();
		stub.scan.mockRejectedValueOnce(new Error("x"));
		await expect(cacheInvalidatePattern("ratelimit:*")).resolves.toBe(false);
	});
});

describe("fail-open when disconnected", () => {
	test("helpers return null/false and stub is not called after closeValkey", async () => {
		await boot();
		await closeValkey();

		stub.set.mockClear();
		stub.get.mockClear();
		stub.del.mockClear();
		stub.scan.mockClear();

		expect(isValkeyConnected()).toBe(false);
		await expect(cacheGet("k")).resolves.toBeNull();
		await expect(cacheSet("k", { a: 1 }, 60)).resolves.toBe(false);
		await expect(cacheDelete("k")).resolves.toBe(false);
		await expect(cacheInvalidatePattern("ratelimit:*")).resolves.toBe(false);

		expect(stub.get).not.toHaveBeenCalled();
		expect(stub.set).not.toHaveBeenCalled();
		expect(stub.del).not.toHaveBeenCalled();
		expect(stub.scan).not.toHaveBeenCalled();
	});
});

describe("closeValkey", () => {
	test("closes stub, resets connection, cacheSet fails closed", async () => {
		await boot();
		expect(isValkeyConnected()).toBe(true);

		await closeValkey();

		expect(stub.close).toHaveBeenCalledTimes(1);
		expect(isValkeyConnected()).toBe(false);
		await expect(cacheSet("k", { a: 1 }, 60)).resolves.toBe(false);
		expect(stub.set).not.toHaveBeenCalled();
	});
});
