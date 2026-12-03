// tests/unit/server-opensearch-failure.test.js
import { jest } from "@jest/globals";

process.env.OPENSEARCH_URL = "http://localhost:9200";
process.env.OPENSEARCH_USERNAME = "admin";
process.env.OPENSEARCH_PASSWORD = "x";

const mockSearch = jest.fn(async () => {
	throw new Error("index_not_found_exception");
});
const mockLogError = jest.fn();

await jest.unstable_mockModule("../../server/services/adminConfigService.js", () => ({
	getAdminConfig: async () => ({}),
}));
await jest.unstable_mockModule("../../server/utils/logger.js", () => ({
	logInfo: jest.fn(),
	logWarn: jest.fn(),
	logError: mockLogError,
}));
await jest.unstable_mockModule("@opensearch-project/opensearch", () => ({
	Client: class {
		async ping() {
			return true;
		}
		async search(...args) {
			return mockSearch(...args);
		}
	},
}));

const { searchOpenSearch } = await import("../../server/services/openSearchService.js");

describe("searchOpenSearch failure is diagnosable", () => {
	test("returns a database fallback with the real error and logs it", async () => {
		const result = await searchOpenSearch({ index: "products", query: "test" });
		expect(result.engine).toBe("database");
		expect(result.error_code).toBe("opensearch_error");
		expect(result.error).toMatch(/index_not_found_exception/);
		expect(result.ids).toEqual([]);
		expect(mockLogError).toHaveBeenCalledWith(
			"opensearch_search_failed",
			expect.objectContaining({ error: expect.stringContaining("index_not_found_exception") }),
		);
	});
});
