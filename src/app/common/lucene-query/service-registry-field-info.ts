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

import { QueryFieldInfo } from "./queryFieldInfo";

export const srFieldInfo: QueryFieldInfo[] = [
{
    // not a SECOM parameter: see common/searchPattern.ts
    name: 'Any field',
    value: 'any',
},
{
    name: 'Name',
    value: 'name',
},
{
    name: 'Status',
    value: 'status',
},
{
    name: 'Version',
    value: 'version',
},
{
    name: 'Keywords',
    value: 'keywords',
},
{
    name: 'Description',
    value: 'description',
},
{
    name: 'Data product type',
    value: 'dataProductType',
},
{
    name: 'Specification ID',
    value: 'specificationId',
},
{
    name: 'Design ID',
    value: 'designId',
},
{
    name: 'Instance ID (MRN)',
    value: 'instanceId',
},
{
    name: 'MMSI',
    value: 'mmsi',
},
{
    name: 'IMO number',
    value: 'imo',
},
{
    name: 'Service type',
    value: 'serviceType',
},
{
    name: 'UN/LOCODE',
    value: 'unlocode',
},
{
    name: 'Endpoint URI',
    value: 'endpointUri',
},
];
