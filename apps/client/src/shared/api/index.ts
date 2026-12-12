const REQUEST_TIMEOUT = 15000;

export const request = async <T>(path: string, method: string, data?: unknown, signal?: AbortSignal): Promise<T> => {
	const timeout = AbortSignal.timeout(REQUEST_TIMEOUT);
	const response = await fetch('/api/' + path, {
		method,
		signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
		headers: data ? { 'Content-Type': 'application/json' } : undefined,
		body: JSON.stringify(data),
	});

	if (!response.ok) {
		throw new Error();
	}

	if (response.status === 204) {
		return undefined as T;
	}

	return response.json();
};
