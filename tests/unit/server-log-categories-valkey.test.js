import { detectCategory } from "../../server/log/categories.js";
import { matchQuery } from "../../server/log/search.js";

describe("[valkey] log routing", () => {
	test('detectCategory("[valkey] Connected to Valkey") is "redis"', () => {
		expect(detectCategory("[valkey] Connected to Valkey")).toBe("redis");
	});

	test('detectCategory("[redis] Connected to Redis") is "redis"', () => {
		expect(detectCategory("[redis] Connected to Redis")).toBe("redis");
	});

	test('search "valkey" is a category word', () => {
		const entry = {
			category: "redis",
			level: "info",
			message: "",
			data: null,
			meta: null,
			t: Date.now(),
		};
		// `valkey` is consumed as a category word (not a free-text term), so an
		// empty-message entry still matches and routes to the `redis` category.
		expect(matchQuery("valkey")(entry)).toBe(true);
	});
});
