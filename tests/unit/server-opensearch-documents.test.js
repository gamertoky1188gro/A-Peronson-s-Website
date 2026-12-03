import { toProductDocument, toRequirementDocument } from "../../scripts/ci/opensearch-documents.js";

describe("OpenSearch reindex documents come from real database rows", () => {
	test("a product keeps its database id and indexed price/verified fields", () => {
		const doc = toProductDocument({
			id: "clx123realproduct",
			title: "Real cotton shirts",
			category: "tshirts",
			industry: "garments",
			material: "cotton",
			moderated: true,
			company_role: "factory",
			priceBaseMin: 2.5,
			priceOriginalMax: 3.25,
			currency: "USD",
			color_pantone: "white, black",
			created_at: new Date("2026-01-02T03:04:05Z"),
		});
		expect(doc.id).toBe("clx123realproduct");
		expect(doc.title).toBe("Real cotton shirts");
		expect(doc.price_base_min).toBe(2.5);
		expect(doc.price_base_max).toBe(3.25);
		expect(doc.verified).toBe(true);
		expect(doc.org_type).toBe("factory");
		expect(doc.color_pantone_codes).toEqual(["white", "black"]);
		expect(doc.created_at).toBe("2026-01-02T03:04:05.000Z");
	});

	test("a requirement keeps its database id and indexed capacity/price fields", () => {
		const doc = toRequirementDocument({
			id: "clx456realrequirement",
			title: "Need 5000 cotton shirts",
			status: "active",
			capacity_min: "5000",
			priceBaseMin: 2,
			priceBaseMax: 3.5,
			currency: "USD",
			created_at: new Date("2026-02-03T04:05:06Z"),
		});
		expect(doc.id).toBe("clx456realrequirement");
		expect(doc.capacity_min).toBe(5000);
		expect(doc.price_base_min).toBe(2);
		expect(doc.price_base_max).toBe(3.5);
		expect(doc.created_at).toBe("2026-02-03T04:05:06.000Z");
	});
});
