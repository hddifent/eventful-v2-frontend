import * as m from '$lib/paraglide/messages.js';

const codeMap: Record<string, typeof m.dummy> = {
	INVALID_CREDENTIAL: m.api_code_invalid_cred
};

export const mapErrorCode = (code?: string) => {
	if (!code) {
		return null;
	}

	if (code in codeMap) {
		return codeMap[code]();
	}
	return code;
};
