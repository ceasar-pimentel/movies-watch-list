class QueryClient {
	cache: Map<string, unknown>;
	subscribers: Map<string, Set<() => void>>;

	constructor() {
		this.cache = new Map();
		this.subcribers = new Map();
	}
}

export const queryClient = new QueryClient();
