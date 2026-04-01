import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Exercise {
    difficulty: string;
    name: string;
    muscleGroup: string;
}
export interface PersonalRecord {
    weight: number;
    date: Time;
    reps: bigint;
    exercise: string;
}
export type Time = bigint;
export interface TrainingProgram {
    id: bigint;
    workouts: Array<string>;
    name: string;
    description: string;
}
export interface Measurement {
    weight: number;
    arms: number;
    date: Time;
    chest: number;
    waist: number;
}
export interface Profile {
    age: bigint;
    weight: number;
    height: number;
    username: string;
    fitnessGoal: string;
    createdAt: Time;
}
export interface Workout {
    id: bigint;
    duration: bigint;
    date: Time;
    name: string;
    createdAt: Time;
    exercises: Array<WorkoutExercise>;
    user: Principal;
    notes: string;
}
export interface WorkoutExercise {
    weight: number;
    reps: bigint;
    sets: bigint;
    exercise: string;
}
export interface UserStats {
    totalWorkouts: bigint;
    bestStreak: bigint;
    currentStreak: bigint;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addMeasurement(weight: number, chest: number, arms: number, waist: number): Promise<void>;
    addPersonalRecord(exercise: string, weight: number, reps: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createProfile(username: string, age: bigint, weight: number, height: number, fitnessGoal: string): Promise<void>;
    createWorkout(name: string, exercises: Array<WorkoutExercise>, duration: bigint, notes: string): Promise<bigint>;
    deleteProfile(): Promise<void>;
    deleteWorkout(id: bigint): Promise<void>;
    getAllMeasurements(): Promise<Array<Measurement>>;
    getAllPersonalRecords(): Promise<Array<PersonalRecord>>;
    getAllProfiles(): Promise<Array<Profile>>;
    getAllProfilesByUsername(): Promise<Array<Profile>>;
    getAllWorkouts(): Promise<Array<Workout>>;
    getCallerProfile(): Promise<Profile | null>;
    getCallerUserProfile(): Promise<Profile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getExerciseLibrary(): Promise<Array<Exercise>>;
    getMyWorkouts(): Promise<Array<Workout>>;
    getProfile(user: Principal): Promise<Profile | null>;
    getTrainingPrograms(): Promise<Array<TrainingProgram>>;
    getUserProfile(user: Principal): Promise<Profile | null>;
    getUserStats(): Promise<UserStats>;
    getWorkout(id: bigint): Promise<Workout>;
    getWorkoutsByUser(user: Principal): Promise<Array<Workout>>;
    isCallerAdmin(): Promise<boolean>;
    isProfileRegistered(): Promise<boolean>;
    saveCallerUserProfile(profile: Profile): Promise<void>;
    updateProfile(age: bigint, weight: number, height: number, fitnessGoal: string): Promise<void>;
    updateWorkout(id: bigint, name: string, exercises: Array<WorkoutExercise>, duration: bigint, notes: string, date: Time): Promise<void>;
}
