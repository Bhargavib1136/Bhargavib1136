import Map "mo:core/Map";
import Array "mo:core/Array";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Order "mo:core/Order";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Type
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  module Project {
    public type MaterialParameters = {
      compositeType : Text;
      baseMatrix : Text;
      reinforcementType : Text;
      fiberVolumeFraction : Float;
      matrixPercentage : Float;
      temperature : Float;
      ph : Float;
      hasCrosslinking : Bool;
    };

    public type PredictionResults = {
      youngsModulus : Float;
      tensileStrength : Float;
      fatigueLife : Float;
      degradationRate : Float;
      reliabilityScore : Float;
    };

    public type Project = {
      id : Nat;
      name : Text;
      materialParameters : MaterialParameters;
      predictionResults : PredictionResults;
      timestamp : Time.Time;
    };

    public func compare(a : Project, b : Project) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  let projects = Map.empty<Principal, List.List<Project.Project>>();
  var nextProjectId = 0;

  func getNextProjectId() : Nat {
    let currentId = nextProjectId;
    nextProjectId += 1;
    currentId;
  };

  public shared ({ caller }) func createProject(name : Text, materialParameters : Project.MaterialParameters, predictionResults : Project.PredictionResults) : async Project.Project {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create projects");
    };

    let newProject : Project.Project = {
      id = getNextProjectId();
      name;
      materialParameters;
      predictionResults;
      timestamp = Time.now();
    };

    let userProjects = switch (projects.get(caller)) {
      case (null) {
        let newList = List.empty<Project.Project>();
        newList.add(newProject);
        newList;
      };
      case (?existingProjects) {
        existingProjects.add(newProject);
        existingProjects;
      };
    };

    projects.add(caller, userProjects);
    newProject;
  };

  public query ({ caller }) func getAllProjects() : async [Project.Project] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access projects");
    };

    switch (projects.get(caller)) {
      case (null) { [] };
      case (?userProjects) {
        userProjects.toArray().sort();
      };
    };
  };

  public query ({ caller }) func getProjectById(projectId : Nat) : async ?Project.Project {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access projects");
    };

    switch (projects.get(caller)) {
      case (null) { null };
      case (?userProjects) {
        userProjects.toArray().find(func(p) { p.id == projectId });
      };
    };
  };

  public shared ({ caller }) func updateProject(projectId : Nat, name : Text, materialParameters : Project.MaterialParameters, predictionResults : Project.PredictionResults) : async Project.Project {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update projects");
    };

    let userProjects = switch (projects.get(caller)) {
      case (null) { Runtime.trap("Project not found") };
      case (?existingProjects) { existingProjects };
    };

    let projectIndex = userProjects.toArray().findIndex(func(p) { p.id == projectId });

    switch (projectIndex) {
      case (null) { Runtime.trap("Project not found") };
      case (?index) {
        let newProject : Project.Project = {
          id = projectId;
          name;
          materialParameters;
          predictionResults;
          timestamp = Time.now();
        };

        let projectsArray = userProjects.toArray();

        if (index >= 0 and index < projectsArray.size()) {
          // FIX: Explicitly specify the type parameter at this call site
          let mutableArray = projectsArray.toVarArray<Project.Project>();
          mutableArray[index] := newProject;
          let newProjectsArray = Array.fromVarArray(mutableArray);
          let updatedProjects = List.empty<Project.Project>();
          newProjectsArray.values().forEach(func(p) { updatedProjects.add(p) });
          projects.add(caller, updatedProjects);
        } else {
          Runtime.trap("Invalid project index");
        };

        newProject;
      };
    };
  };

  public shared ({ caller }) func deleteProject(projectId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete projects");
    };

    let userProjects = switch (projects.get(caller)) {
      case (null) { Runtime.trap("Project not found") };
      case (?existingProjects) { existingProjects };
    };

    let filteredProjects = userProjects.filter(
      func(p) { p.id != projectId }
    );

    if (filteredProjects.size() == userProjects.size()) {
      Runtime.trap("Project not found");
    } else {
      projects.add(caller, filteredProjects);
    };
  };
};
