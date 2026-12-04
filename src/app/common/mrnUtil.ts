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

export const mrnTypeOf = (itemType: string): string =>
    ({ device: 'device', user: 'user', vessel: 'vessel', mms: 'mms', service: 'instance' } as Record<string, string>)[itemType] ?? '';

export const getMrnPrefixFromOrgMrn = (orgMrn: string, entityType: string = ''): string => {
    const list = orgMrn.split(':');
    return list.slice(0,3).join(':')+':entity:'+list.slice(4,6).join(':')+':'+(entityType ? entityType+':' : '');
}

export const isUserEditingTheirOwnData = (userMrn: string, mrnInToken: string): boolean => {
    return userMrn === mrnInToken;
}