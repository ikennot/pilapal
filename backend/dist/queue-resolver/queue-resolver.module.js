"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueueResolverModule = void 0;
const common_1 = require("@nestjs/common");
const queue_resolver_controller_1 = require("./queue-resolver.controller");
const queue_resolver_service_1 = require("./queue-resolver.service");
let QueueResolverModule = class QueueResolverModule {
};
exports.QueueResolverModule = QueueResolverModule;
exports.QueueResolverModule = QueueResolverModule = __decorate([
    (0, common_1.Module)({
        controllers: [queue_resolver_controller_1.QueueResolverController],
        providers: [queue_resolver_service_1.QueueResolverService],
    })
], QueueResolverModule);
//# sourceMappingURL=queue-resolver.module.js.map