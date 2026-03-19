import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MaterialParameters {
    ph: number;
    hasCrosslinking: boolean;
    fiberVolumeFraction: number;
    temperature: number;
    compositeType: string;
    baseMatrix: string;
    reinforcementType: string;
    matrixPercentage: number;
}
export type Time = bigint;
export interface Project {
    id: bigint;
    name: string;
    materialParameters: MaterialParameters;
    predictionResults: PredictionResults;
    timestamp: Time;
}
export interface PredictionResults {
    reliabilityScore: number;
    fatigueLife: number;
    degradationRate: number;
    youngsModulus: number;
    tensileStrength: number;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createProject(name: string, materialParameters: MaterialParameters, predictionResults: PredictionResults): Promise<Project>;
    deleteProject(projectId: bigint): Promise<void>;
    getAllProjects(): Promise<Array<Project>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getProjectById(projectId: bigint): Promise<Project | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateProject(projectId: bigint, name: string, materialParameters: MaterialParameters, predictionResults: PredictionResults): Promise<Project>;
}
