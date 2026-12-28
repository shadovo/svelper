import type { PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
	testDir: 'tests',
	use: {
		baseURL: 'http://127.0.0.1:3000',
	},
	webServer: {
		command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 3000',
		port: 3000,
	},
};

export default config;
