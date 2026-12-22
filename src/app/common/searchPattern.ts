/*
 * Copyright (c) 2025 Maritime Connectivity Platform Consortium
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */


/*
 * Makes the text conditions of the service search forgiving.
 *
 * The registry matches whole words (name, description) or the whole value (keywords), so
 * "Rout" does not find "Route" and "421" does not find the keyword "S-421". It does accept
 * Lucene wildcards, and a term without a field name is looked up in every searchable field.
 * So before the search is signed and sent:
 *   - name, description, keywords: each word the user typed becomes *word* ("contains")
 *   - "any" (the "Any field" condition) is not a SECOM parameter; it is folded into the
 *     name parameter as bare *word* terms, which the registry looks up in every field
 * Text that already contains a wildcard, ~ or a quote is sent as typed.
 */
import {SearchParameters} from 'src/app/backend-api/secom';

const OWN_PATTERN = /[*?~"]/;
// Lucene special characters. ':' is left alone: the registry escapes it itself.
const SPECIAL = /[+\-!(){}\[\]^\\\/&|]/g;

const containsWord = (word: string): string => '*' + word.replace(SPECIAL, '\\$&') + '*';

export const containsPattern = (text: string): string => {
    const t = (text ?? '').trim();
    if (!t || OWN_PATTERN.test(t)) {
        return t;
    }
    return t.split(/\s+/).map(containsWord).join(' ');
};

export const toForgivingSearchParams = (params: SearchParameters): SearchParameters => {
    const out: any = {...params};
    const any = containsPattern(out.any ?? '');
    delete out.any;

    if (typeof out.name === 'string' && out.name.trim()) {
        out.name = containsPattern(out.name);
    }
    if (typeof out.description === 'string' && out.description.trim()) {
        out.description = containsPattern(out.description);
    }
    if (Array.isArray(out.keywords)) {
        out.keywords = out.keywords.map((k: string) => containsPattern(k));
    }
    if (any) {
        // "name:* <terms>": every instance has a name, the bare terms search all fields
        out.name = (out.name ? out.name : '*') + ' ' + any;
    }
    return out as SearchParameters;
};
