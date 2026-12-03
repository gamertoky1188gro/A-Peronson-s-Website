const num = (value) => {
	if (value === null || value === undefined || value === "") return null;
	const parsed = Number.parseFloat(value);
	return Number.isFinite(parsed) ? parsed : null;
};

const list = (value) => {
	if (Array.isArray(value)) return value;
	if (typeof value !== "string") return null;
	const parts = value
		.split(/[,;]/)
		.map((part) => part.trim())
		.filter(Boolean);
	return parts.length > 0 ? parts : null;
};

const timestamp = (value) => {
	if (!value) return null;
	const date = value instanceof Date ? value : new Date(value);
	return Number.isNaN(date.getTime()) ? null : date.toISOString();
};

export function toProductDocument(row) {
	return {
		id: String(row.id),
		title: String(row.title || ""),
		category: row.category || null,
		industry: row.industry || null,
		material: row.material || null,
		color_pantone_codes: list(row.color_pantone),
		customization: list(row.customization_capabilities),
		sample_lead_time_days: num(row.sample_lead_time_days),
		moq_value: num(row.moq),
		price_base_min: num(row.priceBaseMin ?? row.priceOriginalMin),
		price_base_max: num(row.priceBaseMax ?? row.priceOriginalMax),
		base_currency: row.currency || row.currencyOriginal || null,
		lead_time_days: num(row.lead_time_days),
		fabric_gsm: num(row.fabric_gsm),
		created_at: timestamp(row.created_at),
		verified: Boolean(row.moderated),
		org_type: row.company_role || null,
	};
}

export function toRequirementDocument(row) {
	return {
		id: String(row.id),
		title: String(row.title || ""),
		category: row.category || null,
		industry: row.industry || null,
		material: row.material || null,
		color_pantone_codes: list(row.color_pantone),
		customization: list(row.customization_capabilities),
		sample_lead_time_days: num(row.sample_lead_time_days),
		capacity_min: num(row.capacity_min),
		moq_value: num(row.moq),
		price_base_min: num(row.priceBaseMin ?? row.priceOriginalMin),
		price_base_max: num(row.priceBaseMax ?? row.priceOriginalMax),
		base_currency: row.currency || row.currencyOriginal || null,
		lead_time_days: num(row.lead_time_days || row.timeline_days),
		fabric_gsm: num(row.fabric_gsm),
		created_at: timestamp(row.created_at),
		certifications: list(row.certifications_required),
		incoterms: row.incoterms || null,
		payment_terms: row.payment_terms || null,
		document_ready: row.document_ready || null,
		audit_date: row.audit_date || null,
		language_support: row.language_support || null,
	};
}
