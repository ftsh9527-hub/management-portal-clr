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

import {APP_INITIALIZER, NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import {AppRoutingModule} from './app-routing.module';
import {AppComponent} from './app.component';
import {ClarityModule} from "@clr/angular";
import {ApiModule as MIRApiModule, BASE_PATH as IR_BASE_PATH, Configuration} from './backend-api/identity-registry';
import {ApiModule as MSRApiModule, BASE_PATH as SR_BASE_PATH} from './backend-api/service-registry';
import {ApiModule as SECOMApiModule, BASE_PATH as SECOM_BASE_PATH} from './backend-api/secom';
import {initializeKeycloak} from './auth/auth.init';
import {KeycloakAngularModule, KeycloakService} from 'keycloak-angular';
import {HTTP_INTERCEPTORS, HttpClient, provideHttpClient, withInterceptorsFromDi} from "@angular/common/http";
import {TranslateLoader, TranslateModule} from '@ngx-translate/core';
import {TranslateHttpLoader} from '@ngx-translate/http-loader';
import {NotifierModule} from 'gramli-angular-notifier';
import {AppConfig} from './app.config';
import {AuthInterceptor} from './auth/auth.interceptor';
import {SerialNumberInterceptor} from './common/http/serial-number.interceptor';

// AoT requires an exported function for factories
export function HttpLoaderFactory(http: HttpClient) {
    return new TranslateHttpLoader(http, 'assets/i18n/', '.json');
}

@NgModule({
    declarations: [
        AppComponent
    ],
    imports: [
        BrowserModule,
        BrowserAnimationsModule,
        AppRoutingModule,
        NotifierModule,
        ClarityModule,
        MIRApiModule.forRoot(() => {
            return new Configuration({
                basePath: AppConfig.IR_BASE_PATH,
            })
        }),
        MSRApiModule.forRoot(() => {
            return new Configuration({
                basePath: AppConfig.SR_BASE_PATH,
            })
        }),
        SECOMApiModule.forRoot(() => {
            return new Configuration({
                basePath: AppConfig.SR_BASE_PATH + "/api/secom",
            })
        }),
        KeycloakAngularModule,
        TranslateModule.forRoot({
            loader: {
                provide: TranslateLoader,
                useFactory: HttpLoaderFactory,
                deps: [HttpClient]
            }
        })
    ],
    providers: [
        {
            provide: APP_INITIALIZER,
            useFactory: initializeKeycloak,
            multi: true,
            deps: [KeycloakService]
        },
        {provide: IR_BASE_PATH, useValue: AppConfig.IR_BASE_PATH},
        {provide: SR_BASE_PATH, useValue: AppConfig.SR_BASE_PATH},
        {provide: SECOM_BASE_PATH, useValue: AppConfig.SR_BASE_PATH},
        {
            provide: HTTP_INTERCEPTORS,
            useClass: AuthInterceptor,
            multi: true
        },
        {
            provide: HTTP_INTERCEPTORS,
            useClass: SerialNumberInterceptor,
            multi: true
        },
        provideHttpClient(withInterceptorsFromDi())
    ],
    bootstrap: [AppComponent]
})
export class AppModule {
}
