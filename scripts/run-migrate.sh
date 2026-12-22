#!/bin/sh
exec node -e "
process.env.DATABASE_URL_UNPOOLED='postgresql://neondb_owner:npg_zgU9N0iOsZmy@ep-dawn-sun-bcpyy7ju.c-16.us-east-1.aws.neon.tech/neondb?sslmode=require';
import('./migrate-shipping.mjs');
" 2>&1
