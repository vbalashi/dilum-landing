import {checkTranslationRegistry} from './translation-validation.mjs';
const count=checkTranslationRegistry();
console.log(`PASS: ${count} translation reviews across product copy and menus/buttons; keys, placeholders, brands and source/target freshness`);
