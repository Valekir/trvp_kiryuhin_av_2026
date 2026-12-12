export type ById = { Params: { id: string } };

export class ApiError extends Error {
	statusCode: number;

	constructor(statusCode: number) {
		super();
		this.statusCode = statusCode;
	}
}

export const required = <T>(row: T | undefined): T => {
	if (!row) {
		throw new ApiError(404);
	}

	return row;
};

export const id = (value: unknown) => {
	if (typeof value !== 'string' || !value) {
		throw new ApiError(400);
	}

	return value;
};
