"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueueResolverController = void 0;
const common_1 = require("@nestjs/common");
const queue_resolver_service_1 = require("./queue-resolver.service");
const resolve_queue_dto_1 = require("./dto/resolve-queue.dto");
let QueueResolverController = class QueueResolverController {
    queueResolverService;
    constructor(queueResolverService) {
        this.queueResolverService = queueResolverService;
    }
    async resolve(resolveQueueDto) {
        return this.queueResolverService.resolve(resolveQueueDto);
    }
};
exports.QueueResolverController = QueueResolverController;
__decorate([
    (0, common_1.Post)('resolve'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [resolve_queue_dto_1.ResolveQueueDto]),
    __metadata("design:returntype", Promise)
], QueueResolverController.prototype, "resolve", null);
exports.QueueResolverController = QueueResolverController = __decorate([
    (0, common_1.Controller)('queue-resolver'),
    __metadata("design:paramtypes", [queue_resolver_service_1.QueueResolverService])
], QueueResolverController);
//# sourceMappingURL=queue-resolver.controller.js.map