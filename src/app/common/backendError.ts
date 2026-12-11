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
 * Turns a failed backend call into a sentence that can be shown to the user.
 *
 * The backend answers in English. BACKEND_MESSAGES maps a backend message to the text to show
 * instead; it is empty here (English build shows the backend text as is) and is filled in for
 * the Chinese build by offline-kit/mcp/build/portal-zh/apply.py.
 */
export const BACKEND_MESSAGES: Record<string, string> = {};

const TEXT = {
    network: 'Could not reach the server. Please check your network and try again.',
    noReason: 'The server did not give a reason. Please check what you entered and try again.',
    code: 'Error code',
};

export const describeBackendError = (err: any): string => {
    if (err?.status === 0) {
        return TEXT.network;
    }
    let body = err?.error;
    if (typeof body === 'string') {
        try {
            body = JSON.parse(body);
        } catch {
            // plain text is fine to show; an HTML error page (e.g. from the proxy) is not
            body = {message: body.length <= 300 && !body.trim().startsWith('<') ? body : ''};
        }
    }
    const message = (body?.message ?? '').toString().trim();
    if (message) {
        return BACKEND_MESSAGES[message] ?? message;
    }
    return TEXT.noReason + (err?.status ? ' (' + TEXT.code + ' ' + err.status + ')' : '');
};
