declare global {
	namespace NodeJS {
		interface ProcessEnv {
			SERPBEAR_STATE: KVNamespace;
		}
	}
}

export {};
