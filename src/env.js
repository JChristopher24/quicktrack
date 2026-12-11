import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
    DB_HOST: {},
    DB_USER: {},
    DB_PASS: {},
    DB_NAME: {}
});