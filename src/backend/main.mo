import Time "mo:core/Time";
import Map "mo:core/Map";
import Array "mo:core/Array";
import List "mo:core/List";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Type Definitions
  module Profile {
    public type Profile = {
      username : Text;
      age : Nat;
      weight : Float;
      height : Float;
      fitnessGoal : Text;
      createdAt : Time.Time;
    };

    public func compareByUsername(p1 : Profile, p2 : Profile) : Order.Order {
      Text.compare(p1.username, p2.username);
    };
  };

  type Exercise = {
    name : Text;
    muscleGroup : Text;
    difficulty : Text;
  };

  type WorkoutExercise = {
    exercise : Text;
    sets : Nat;
    reps : Nat;
    weight : Float;
  };

  type Workout = {
    id : Nat;
    user : Principal;
    name : Text;
    date : Time.Time;
    exercises : [WorkoutExercise];
    duration : Nat;
    notes : Text;
    createdAt : Time.Time;
  };

  type Measurement = {
    weight : Float;
    chest : Float;
    arms : Float;
    waist : Float;
    date : Time.Time;
  };

  type PersonalRecord = {
    exercise : Text;
    weight : Float;
    reps : Nat;
    date : Time.Time;
  };

  type TrainingProgram = {
    id : Nat;
    name : Text;
    description : Text;
    workouts : [Text];
  };

  type UserStats = {
    totalWorkouts : Nat;
    currentStreak : Nat;
    bestStreak : Nat;
  };

  // State
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let profiles = Map.empty<Principal, Profile.Profile>();
  let workouts = Map.empty<Nat, (Principal, Workout)>();
  let measurements = Map.empty<Principal, [Measurement]>();
  let personalRecords = Map.empty<Principal, [PersonalRecord]>();
  var nextWorkoutId = 1;

  let exerciseLibrary : [Exercise] = [
    {
      name = "Bench Press";
      muscleGroup = "Chest";
      difficulty = "Intermediate";
    },
    {
      name = "Squat";
      muscleGroup = "Legs";
      difficulty = "Intermediate";
    },
  ];

  let trainingPrograms : [TrainingProgram] = [
    {
      id = 1;
      name = "Beginner Full Body";
      description = "3 day full body split for beginners";
      workouts = ["Workout A", "Workout B"];
    },
  ];

  // Type helpers
  func getProfileInternal(user : Principal) : Profile.Profile {
    switch (profiles.get(user)) {
      case (null) { Runtime.trap("User not found") };
      case (?profile) { profile };
    };
  };

  // Frontend-required profile functions
  public query ({ caller }) func getCallerUserProfile() : async ?Profile.Profile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    profiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?Profile.Profile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    profiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : Profile.Profile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    profiles.add(caller, profile);
  };

  public shared ({ caller }) func createProfile(username : Text, age : Nat, weight : Float, height : Float, fitnessGoal : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create profiles");
    };
    if (profiles.containsKey(caller)) {
      Runtime.trap("Profile already exists. Use update to modify existing profile.");
    };
    let profile : Profile.Profile = {
      username;
      age;
      weight;
      height;
      fitnessGoal;
      createdAt = Time.now();
    };
    profiles.add(caller, profile);
  };

  public shared ({ caller }) func updateProfile(age : Nat, weight : Float, height : Float, fitnessGoal : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update profiles");
    };
    let profile = getProfileInternal(caller);
    let profileCopy : Profile.Profile = {
      username = profile.username;
      age;
      weight;
      height;
      fitnessGoal;
      createdAt = profile.createdAt;
    };
    profiles.add(caller, profileCopy);
  };

  public shared ({ caller }) func createWorkout(name : Text, exercises : [WorkoutExercise], duration : Nat, notes : Text) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create workouts");
    };
    if (not profiles.containsKey(caller)) {
      Runtime.trap("Profile not found. Create a profile first.");
    };
    let workout : Workout = {
      id = nextWorkoutId;
      user = caller;
      name;
      date = Time.now();
      exercises;
      duration;
      notes;
      createdAt = Time.now();
    };
    workouts.add(nextWorkoutId, (caller, workout));
    nextWorkoutId += 1;
    workout.id;
  };

  public shared ({ caller }) func updateWorkout(id : Nat, name : Text, exercises : [WorkoutExercise], duration : Nat, notes : Text, date : Time.Time) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update workouts");
    };
    switch (workouts.get(id)) {
      case (null) { Runtime.trap("Workout not found") };
      case (?(owner, workout)) {
        if (owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only update your own workouts");
        };
        let workoutCopy : Workout = {
          id;
          user = workout.user;
          name;
          date;
          exercises;
          duration;
          notes;
          createdAt = workout.createdAt;
        };
        workouts.add(id, (owner, workoutCopy));
      };
    };
  };

  public shared ({ caller }) func deleteWorkout(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete workouts");
    };
    switch (workouts.get(id)) {
      case (null) { Runtime.trap("Workout not found") };
      case (?(owner, _)) {
        if (owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only delete your own workouts");
        };
        workouts.remove(id);
      };
    };
  };

  public shared ({ caller }) func addMeasurement(weight : Float, chest : Float, arms : Float, waist : Float) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add measurements");
    };
    if (not profiles.containsKey(caller)) {
      Runtime.trap("Profile not found. Create a profile first.");
    };
    let newMeasurement : Measurement = {
      weight;
      chest;
      arms;
      waist;
      date = Time.now();
    };
    switch (measurements.get(caller)) {
      case (null) {
        measurements.add(caller, [newMeasurement]);
      };
      case (?existing) {
        measurements.add(caller, existing.concat([newMeasurement]));
      };
    };
  };

  public shared ({ caller }) func addPersonalRecord(exercise : Text, weight : Float, reps : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add personal records");
    };
    if (not profiles.containsKey(caller)) {
      Runtime.trap("Profile not found. Create a profile first.");
    };
    let newRecord : PersonalRecord = {
      exercise;
      weight;
      reps;
      date = Time.now();
    };
    switch (personalRecords.get(caller)) {
      case (null) {
        personalRecords.add(caller, [newRecord]);
      };
      case (?existing) {
        personalRecords.add(caller, existing.concat([newRecord]));
      };
    };
  };

  public query ({ caller }) func getCallerProfile() : async ?Profile.Profile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    switch (profiles.get(caller)) {
      case (null) { Runtime.trap("User not found") };
      case (profile) { profile };
    };
  };

  public query ({ caller }) func getProfile(user : Principal) : async ?Profile.Profile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    switch (profiles.get(user)) {
      case (null) { Runtime.trap("User not found") };
      case (profile) { profile };
    };
  };

  public query ({ caller }) func getMyWorkouts() : async [Workout] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view workouts");
    };
    if (not profiles.containsKey(caller)) {
      Runtime.trap("Profile not found. Create a profile first.");
    };
    let userWorkouts = List.empty<Workout>();
    workouts.entries().forEach(
      func((_, (owner, workout))) {
        if (owner == caller) {
          userWorkouts.add(workout);
        };
      }
    );
    userWorkouts.toArray();
  };

  public query ({ caller }) func getWorkoutsByUser(user : Principal) : async [Workout] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Admin access required");
    };
    let userWorkouts = List.empty<Workout>();
    workouts.entries().forEach(
      func((_, (owner, workout))) {
        if (owner == user) {
          userWorkouts.add(workout);
        };
      }
    );
    userWorkouts.toArray();
  };

  public query ({ caller }) func getAllWorkouts() : async [Workout] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Admin access required to view all workouts");
    };
    workouts.entries().map(func((_, (_, workout))) { workout }).toArray();
  };

  public query ({ caller }) func getAllMeasurements() : async [Measurement] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view measurements");
    };
    switch (measurements.get(caller)) {
      case (null) { [] };
      case (?measurements) { measurements };
    };
  };

  public query ({ caller }) func getAllPersonalRecords() : async [PersonalRecord] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view personal records");
    };
    switch (personalRecords.get(caller)) {
      case (null) { [] };
      case (?records) { records };
    };
  };

  public query ({ caller }) func getWorkout(id : Nat) : async Workout {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view workouts");
    };
    switch (workouts.get(id)) {
      case (null) { Runtime.trap("Workout not found") };
      case (?(owner, workout)) {
        if (owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own workouts");
        };
        workout;
      };
    };
  };

  public query func getExerciseLibrary() : async [Exercise] {
    exerciseLibrary;
  };

  public query func getTrainingPrograms() : async [TrainingProgram] {
    trainingPrograms;
  };

  public query ({ caller }) func getUserStats() : async UserStats {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view stats");
    };
    // First workout is at workout id 1
    if (not workouts.containsKey(1)) {
      return {
        totalWorkouts = 0;
        currentStreak = 0;
        bestStreak = 0;
      };
    };

    let filtered = workouts.entries().filter(
      func((_, (owner, workout))) { owner == caller }
    );
    let userWorkoutCount = filtered.size();

    {
      totalWorkouts = userWorkoutCount;
      currentStreak = 0;
      bestStreak = 0;
    };
  };

  public query ({ caller }) func getAllProfiles() : async [Profile.Profile] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Admin access required to view all profiles");
    };
    profiles.values().toArray();
  };

  public query ({ caller }) func getAllProfilesByUsername() : async [Profile.Profile] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Admin access required to view all profiles");
    };
    profiles.values().toArray().sort(Profile.compareByUsername);
  };

  public query ({ caller }) func isProfileRegistered() : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check profile registration");
    };
    profiles.containsKey(caller);
  };

  public shared ({ caller }) func deleteProfile() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete profiles");
    };
    if (not profiles.containsKey(caller)) {
      Runtime.trap("Profile not found. Create a profile first.");
    };

    let workoutIdsToRemove = List.empty<Nat>();
    workouts.entries().forEach(
      func((id, (owner, _))) {
        if (owner == caller) {
          workoutIdsToRemove.add(id);
        };
      }
    );
    workoutIdsToRemove.toArray().forEach(func(id) { workouts.remove(id) });

    profiles.remove(caller);
    measurements.remove(caller);
    personalRecords.remove(caller);
  };
};
