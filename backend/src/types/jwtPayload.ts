import { userRoles } from "./user.interface.js";

export interface jwtTokenPayload{
    userId:string;
    userRole:userRoles
}