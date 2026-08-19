// ============================================================================
//  OVERWORLD DATA MATRIX — Sarthak Kanade Portfolio Data
//  Authentic Project Records, Systems Engineering, Skill Tree & Campaign Journey
// ============================================================================

import coverShootopia from '../assets/art/project-shootopia.jpg'
import coverBravery from '../assets/art/project-bravery.jpg'
import coverGalaxyStrike from '../assets/art/project-galaxy-strike.jpg'
import coverRoyalRun from '../assets/art/project-royal-run.jpg'
import coverGuardiansOath from '../assets/art/project-guardians-oath.jpg'

export type Project = {
  id: string
  title: string
  status: 'IN DEVELOPMENT' | 'COMPLETED'
  questType: 'MAIN QUEST' | 'SYSTEM PROTOTYPE' | 'MECHANIC LAB' | 'FIRST PROTOTYPE'
  category: 'ALL' | 'MAIN' | '2D' | '3D'
  genre: string
  engine: string
  role: string
  year: string
  cover: string
  tagline: string
  description: string
  built: string[]
  challenge: string
  tech: string[]
  outcome: string
  link?: string
  github?: string
}

export const projects: Project[] = [
  // ---------- 01: THE ACTIVE IN-DEVELOPMENT ORIGINAL PROJECT - SHOOTOPIA ----------
  {
    id: 'shootopia',
    title: 'SHOOTOPIA',
    status: 'IN DEVELOPMENT',
    questType: 'MAIN QUEST',
    category: 'MAIN',
    genre: 'Multiplayer 3D Action Arena Shooter',
    engine: 'Unity 6 (NGO / UTP)',
    role: 'Lead Gameplay & Network Programmer',
    year: '2026 — ACTIVE',
    cover: coverShootopia,
    tagline: 'Original high-mobility 3D arena combat, authoritative Netcode synchronization, and ballistic elemental weapons.',
    description:
      'Currently developing Shootopia, an original fast-paced multiplayer 3D arcade arena shooter featuring high-mobility momentum combat, diverse ballistic and elemental weapon arsenals, dynamic networked loot drops, and low-latency multiplayer architecture. Engineered from scratch with a decoupled Hierarchical Finite State Machine (HFSM), Unity Netcode for GameObjects (NGO), component-based entity architecture, and ScriptableObject-driven weapon & ability configurations.',
    built: [
      'Authoritative Multiplayer Networking & State Sync: Architected low-latency Netcode foundation using Unity NGO + UTP with Relay & Lobby integration, ClientNetworkTransform prediction, firing RPCs, and server-replicated health/damage (IDamageable, PlayerHealth, PlayerShield).',
      'Hierarchical Finite State Machine (HFSM) Locomotion: State-driven player controller (CharacterMotor, StateFactory) managing 8+ motion states (Locomotion, Airborne, Jump sequences, Dash, Roll with i-frames) and camera-relative velocity mapping for 360° strafing.',
      'Ballistic Kinematics & Elemental Projectile Engine: Analytical parabolic arc projection (ThrowableTrajectoryPredictor), ricochet bounce calculations, and tactical status effects (Cryo freeze fields, Flame DoT, Plasma, Smoke LoS, Void Gravitational Singularity, Trip Mines).',
      'Networked Loot Crates & Weapon Socketing: Event-driven loot unboxing with 3D rotating preview holograms, Two-Bone Hand Inverse Kinematics (WeaponHandIK) procedural grip, dynamic recoil/spread models, and ScriptableObject ammo architectures (WeaponSO).',
      'Modular Multi-Mode Game Loop & Replicated HUD: Interface-driven mode framework (GameModeBase, FFAMode, TDMMode, IScoreProvider) with dynamic round timers, replicated scoreboards, kill-feed broadcasts, and interactive 3D avatar customizer stages.',
    ],
    challenge:
      'Eliminating projectile desync, rubberbanding during high-speed dodge/roll states, and frame drops caused by high-frequency physics raycasting. Solved by architecting a hybrid client-predicted kinematic projectile controller with server-authoritative hit verification over RPCs, non-allocating overlap buffers (Physics.OverlapSphereNonAlloc), dynamic VFX pooling, and dirty-flag event dispatching to achieve a locked 60+ FPS under intense multiplayer loads.',
    tech: [
      'Unity 6 (6000.x)',
      'C#',
      'Netcode for GameObjects (NGO)',
      'Unity Transport (UTP)',
      'Unity Relay & Lobby',
      'Universal RP 3D',
      'New Input System',
      'Cinemachine 3',
      'Animation Rigging (Two-Bone Hand IK)',
      'Hierarchical FSM',
      'ScriptableObjects',
      'Physics.OverlapSphereNonAlloc',
      'Git LFS',
    ],
    outcome:
      'Feature-complete playable multiplayer alpha / vertical slice with functional FFA & TDM matchmaking, synchronized loot crates, tactical weapon arsenal, and seamless lobby-to-match loops.',
    github: 'https://github.com/SarthakKanade/Shootopia',
  },

  // ---------- 02: COMPLETED 2D SYSTEM PROTOTYPE - BRAVERY (METROIDVANIA 2D) ----------
  {
    id: 'bravery',
    title: 'BRAVERY (QUEST 2D)',
    status: 'COMPLETED',
    questType: 'SYSTEM PROTOTYPE',
    category: '2D',
    genre: '2D Metroidvania Action-RPG',
    engine: 'Unity 6 (URP 2D)',
    role: 'Gameplay & Systems Programmer',
    year: '2025',
    cover: coverBravery,
    tagline: 'Advanced 2D Metroidvania prototype with 13+ state HFSM combat, ballistic parabolic sword throws, and XOR-encrypted persistence.',
    description:
      'An advanced 2D Metroidvania Action-RPG prototype built by following and expanding upon comprehensive course architecture to master complex game systems: a modular 13+ state hierarchical finite state machine, component-based entity architecture, kinematic ballistic trajectories, and ScriptableObject-driven data containers.',
    built: [
      'Hierarchical Finite State Machine (HFSM) Combat: Decoupled FSM controlling 13+ player states (combo chaining, air combat, wall jumps/slides, counter-attacks, domain expansion) and multi-tiered boss AI with predictive spellcasting and parry windows (ICounterable, IDamageable).',
      'Physics-Driven Ballistic Trajectory & Skill Engine: ScriptableObject skill tree powering 5 skill archetypes, featuring real-time kinematic parabolic trajectory prediction for recallable/bouncing swords, time-slowing Domain Expansions, Time Echo decoys, and rewind Crystal Shards.',
      'Layered Stat, Resistance & Tri-Elemental Pipeline: Attribute engine (Strength, Agility, Intelligence, Vitality) computing diminishing-return armor mitigation curves (capped at 85%), evasion/crit scaling, and tri-elemental reactions (Fire burn, Ice freeze/slow, Lightning shock).',
      'Modular Inventory, Equipment, Crafting & Economy: Event-driven inventory supporting equipment slots with automatic stat hooks, Blacksmith recipe crafting with preview validation, Merchant buying/selling, storage containers, and quick-item hotbars.',
      'Encrypted Game Data Persistence Pipeline: Interface-driven (ISaveable) save/load architecture utilizing custom XOR bitwise data encryption and JSON serialization to reliably persist player inventory, equipped items, gold, quest progression, and skill tree nodes.',
    ],
    challenge:
      'Balancing high-frequency stat recalculation and smooth ballistic arc visualization without performance hitches. Solved by replacing expensive physics pre-simulation with an analytical kinematic curve projection (p(t) = p0 + v0*t + 0.5*g*t^2) for trajectory dots, and implementing a dirty-flag lazy evaluation pattern (needToCalculate) across all stat modifier groups to eliminate redundant per-frame allocation cycles.',
    tech: [
      'Unity 6 (6000.4)',
      'C# (.NET Standard)',
      'Universal RP 2D',
      '2D Lights & VFX',
      'Parallax Backgrounds',
      'New Input System',
      'Cinemachine 3',
      'Hierarchical FSM',
      'ScriptableObjects',
      'Observer (Action Events)',
      'Interface Contracts (IDamageable, ISaveable)',
      'XOR Bitwise Encryption',
      'Git LFS',
    ],
    outcome:
      'Feature-complete vertical slice prototype stage with playable multi-level progression, interactive NPC/quest pipelines, and fully implemented multi-phase boss encounters.',
    github: 'https://github.com/SarthakKanade/GameDev-Quest-2D',
  },

  // ---------- 03: COMPLETED 3D MECHANIC PROTOTYPE - GALAXY STRIKE ----------
  {
    id: 'galaxy-strike',
    title: 'GALAXY STRIKE',
    status: 'COMPLETED',
    questType: 'MECHANIC LAB',
    category: '3D',
    genre: '3D Sci-Fi Rail Shooter',
    engine: 'Unity 6 (URP 3D)',
    role: 'Gameplay & Systems Programmer',
    year: '2025',
    cover: coverGalaxyStrike,
    tagline: '3D rail shooter mechanic prototype with spline-driven canyon flight, procedural roll banking, and dynamic convergent particle ballistics.',
    description:
      'A 3D Sci-Fi Rail Shooter mechanic prototype engineered while studying 3D flight kinematics and cinematic tooling in Unity. Features agile starfighter combat, spline-driven canyon navigation, converging particle ballistics, and scripted cinematic wave choreography built with modular components and an event-driven HUD.',
    built: [
      'Spline Rail Navigation & Procedural Banking: Flight controller evaluating CinemachinePath distance units with real-time look-ahead tangent sampling (d + Δd) and local coordinate inverse projection (InverseTransformPoint) to calculate procedural roll/banking angles (-localTarget.x * bankingAmount) with Quaternion.Slerp.',
      '6-DOF Kinematic Flight Controls & Viewport Clamping: Responsive starfighter movement using Unity New Input System, horizontal/vertical bounding clamps (Mathf.Clamp) to restrict flight inside camera viewport, and dual-axis pitch/roll torque interpolation (Quaternion.Lerp).',
      'Screen-to-World Convergent Particle Ballistics: Dual-cannon targeting system bridging 2D crosshairs with 3D particle emitters via Camera.main.ScreenToWorldPoint and dynamic Quaternion.LookRotation alignment, leveraging OnParticleCollision callbacks for performant hit detection.',
      'Proximity-Driven Enemy AI & Ballistic Threat Engine: Modular enemy combatants featuring distance-triggered detection rings, predictive lead tracking (LookAt), cooldown-regulated firing routines, and layered destruction VFX lifecycle management.',
      'Cinematic Timeline Narrative & Decoupled HUD: Synchronized procedural level progression using Unity Timeline playable assets with Signal Emitters/Receivers for dialogue subtitles and wave triggers, paired with Observer UnityEvent<float> health dispatching for dynamic UI fill bars.',
    ],
    challenge:
      'Fixed parallax drift & laser disparity on high-speed spline banking turns by calculating a real-time world-space focal point (P_target = ScreenToWorldPoint(x, y, d_target)) and applying dynamic per-frame angular correction (v = P_target - P_emitter) to each laser hardpoint Quaternion.LookRotation, ensuring pinpoint laser convergence and zero hit registration drift.',
    tech: [
      'Unity 6 (6000.3.9f1)',
      'C# (9+ / .NET)',
      'Universal RP 17.3',
      'Post-Processing (ACES, Bloom, Vignette)',
      'Shader Graph',
      'CPU/GPU Particle Systems',
      'Cinemachine 3 Splines',
      'Unity Timeline & Signals',
      'New Input System',
      'Observer Pattern',
      'Screen-to-World Projection',
      'Git',
    ],
    outcome:
      'Playable mechanic prototype featuring spline-driven canyon navigation, dynamic wave encounters, convergent laser ballistics, real-time HUD integration, and cinematic dialogue orchestration.',
    github: 'https://github.com/SarthakKanade/Galaxy_Strike',
  },

  // ---------- 04: COMPLETED 3D RUNNER PROTOTYPE - ROYAL RUN (RUMBLE RUN) ----------
  {
    id: 'royal-run',
    title: 'ROYAL RUN',
    status: 'COMPLETED',
    questType: 'MECHANIC LAB',
    category: '3D',
    genre: '3D Endless Arcade Runner',
    engine: 'Unity 6 (URP 3D)',
    role: 'Gameplay & Physics Programmer',
    year: '2025',
    cover: coverRoyalRun,
    tagline: '3D endless runner prototype with dynamic slide collider deformation, chunk pooling, and predatory pursuit AI.',
    description:
      'A high-octane 3D endless arcade runner prototype built while mastering 3D PhysX, procedural chunk streaming, and predatory AI behavior. Features responsive melee combat, procedural medieval environments, dynamic predator pursuit AI, and cinematic camera feedback.',
    built: [
      'Physics-Driven 3D Locomotion & Dynamic Slide Deformation: 3D character controller with real-time CapsuleCollider deformation during slides (halving height while mathematically recalculating center offsets), SphereCast grounding with Y-velocity normalization, and animation-synced BoxCast melee sweeps.',
      'Procedural Chunk Streaming & Dynamic Difficulty Scaling: Endless modular level generation featuring seamless chunk instantiation, recycling, and frustum culling, driven by progressive speed acceleration curves v(t) = clamp(v0 + a*t, vmin, vmax) and deterministic checkpoints.',
      'Dynamic Threat Pursuit AI & Reactive Post-Processing: Multi-state predatory pursuit (BearController / VoidWall) with smooth lateral player tracking, surge/retreat aggression timers on player stumbles, and proximity-driven URP screen-space Vignette modulation (InverseLerp proximity).',
      'Cinematic Game-Feel & Consumable Buff Pipeline: Cinemachine dynamic FOV warp synchronized with speed streaks, 6-DOF camera impulse shake on obstacle impacts, and consumable power-up abilities (invincibility, 2x speed acceleration, shield absorption).',
      'Asynchronous DOTween UI & Multiplier Scoring: Animated HUD and Game Over interface utilizing staggered DOTween sequencing, distance-coin multiplier scoring formula Score = floor(Distance) * (Coins + 1), and PlayerPrefs high-score persistence.',
    ],
    challenge:
      'Eliminating physics jitter, mesh clipping, and collider tunneling during high-speed slide transitions and obstacle impacts. Solved by decoupling visual mesh tilt transformations from the physical Rigidbody, upgrading collision detection to ContinuousDynamic, and dynamically updating CapsuleCollider.center alongside height modifications (y_center = y_bottom + h_new/2) to keep the collider base firmly locked to the ground plane.',
    tech: [
      'Unity 6 (6000.3.9f1)',
      'C# (.NET Standard)',
      'Universal RP 17.3',
      'Volume Post-Processing',
      'Shuriken Particle Systems',
      'New Input System',
      'Cinemachine 3.1 & Impulse',
      'DOTween Pro',
      'PhysX ContinuousDynamic',
      'SphereCast / BoxCast',
      'Modular Chunk Pooling',
      'PlayerPrefs',
    ],
    outcome:
      'Feature-complete playable runner prototype featuring high-speed combat running mechanics, responsive obstacle destruction, consumable power-up abilities, adaptive difficulty scaling, and a fully polished UI/HUD pipeline.',
    github: 'https://github.com/SarthakKanade/Rumble_Run',
  },

  // ---------- 05: COMPLETED 2D GENESIS PROTOTYPE - GUARDIAN'S OATH ----------
  {
    id: 'guardians-oath',
    title: "GUARDIAN'S OATH",
    status: 'COMPLETED',
    questType: 'FIRST PROTOTYPE',
    category: '2D',
    genre: '2D Action-Adventure Mini-Game',
    engine: 'Unity (2D Engine)',
    role: 'Solo Developer (First Prototype)',
    year: '2024',
    cover: coverGuardiansOath,
    tagline: "The genesis milestone — Sarthak's first 2D action game prototype built in Unity by following tutorial foundations, featuring top-down combat and WebGL deployment.",
    description:
      "Guardian's Oath is Sarthak's foundational 2D mini-game prototype made in Unity by following tutorial architecture. Inspired by classic top-down action RPGs, this project represents the starting catalyst of his game development journey, establishing foundational C# scripting, 2D physics, animation state blending, and build pipeline workflows.",
    built: [
      'Foundational Top-Down 2D Movement & Combat: Engineered 8-directional player controller with responsive sword attack animations, hitbox triggers, and health/knockback resolution.',
      'Basic Enemy AI Patrol & Chase Loops: Built distance-based proximity detection for enemy goblins/slimes with state-swapping between waypoint patrolling and player pursuit.',
      'Tilemap Level Design & 2D Collider Setup: Implemented 2D Tilemap grid layers with CompositeColliders for smooth wall collisions and navigable dungeon arenas.',
      'Player Health, Coins & Game Loop: Created UI heart health displays, pickup item collection events, game over fail states, and victory condition triggers.',
      'WebGL Optimization & Deployment: Configured Unity WebGL build pipeline with asset compression and lightweight canvas rendering for instant browser playability.',
    ],
    challenge:
      'Learning the core concepts of Unity component lifecycle (Update vs FixedUpdate), collision matrix layers, and preventing player sprite jittering during tilemap wall slides. Solved by standardizing Rigidbody2D velocity calculations and applying continuous 2D collision detection.',
    tech: [
      'Unity Engine',
      'C#',
      '2D Tilemap System',
      'Rigidbody2D Physics',
      '2D Animation & Animator',
      'uGUI Interface',
      'WebGL Build Pipeline',
      'Git Version Control',
    ],
    outcome:
      'Successfully completed learning prototype published as the first repository on GitHub with playable WebGL export, cementing foundational C# scripting and systems engineering passion.',
    github: 'https://github.com/SarthakKanade/Guardians-Oath',
  },
]

// ============================================================================
//  SKILL TREE & TECH LOADOUT DATA
//  Organized by Core Loadout (Equipped) & Currently Leveling Up
// ============================================================================

export type SkillItem = {
  name: string
  lvl: number
  maxLvl: number
  desc: string
  highlights: string[]
}

export type SkillBranch = {
  name: string
  tag: string
  type: 'CORE' | 'LEVELING'
  color: 'coral' | 'teal' | 'mustard'
  summary: string
  skills: SkillItem[]
}

export const skillBranches: SkillBranch[] = [
  {
    name: 'ENGINE & ARCHITECTURE',
    tag: 'CORE LOADOUT',
    type: 'CORE',
    color: 'coral',
    summary: 'Hierarchical state machines, component decoupling, and encrypted game data persistence.',
    skills: [
      {
        name: 'Hierarchical State Machines (HFSM)',
        lvl: 5,
        maxLvl: 5,
        desc: 'Decoupled, modular state-driven combat & locomotion architectures.',
        highlights: ['13+ State combat combos', 'Boss phase & AI behavior trees', 'AnimationExitSMB behaviors', 'Clean state transitions & i-frames'],
      },
      {
        name: 'Component & Data Architecture',
        lvl: 5,
        maxLvl: 5,
        desc: 'Scalable ScriptableObject data containers, observer events, and interface contracts.',
        highlights: ['ScriptableObject architecture', 'Observer (Action<T> events)', 'Interface contracts (IDamageable, ISaveable)', 'Dirty-flag lazy evaluation'],
      },
      {
        name: 'Encrypted Game Data Persistence',
        lvl: 5,
        maxLvl: 5,
        desc: 'Interface-driven (ISaveable) save/load architecture with XOR bitwise data encryption.',
        highlights: ['XOR bitwise JSON obfuscation', 'ISaveable interface contracts', 'PlayerPrefs score serialization', 'Serializable dictionaries'],
      },
    ],
  },
  {
    name: 'PHYSICS, KINEMATICS & MATH',
    tag: 'CORE LOADOUT',
    type: 'CORE',
    color: 'teal',
    summary: 'Analytical trajectory projection, non-allocating physics, and procedural kinematics.',
    skills: [
      {
        name: 'Ballistic Kinematics & Trajectory',
        lvl: 5,
        maxLvl: 5,
        desc: 'Real-time analytical parabolic arc calculation and vector reflection ricochets.',
        highlights: ['Parabolic curve projection p(t)', 'Vector reflection ricochets', 'Screen-to-World 3D convergence', 'Quaternion Slerp/Lerp damping'],
      },
      {
        name: 'Player Controllers & PhysX',
        lvl: 5,
        maxLvl: 5,
        desc: 'High-speed 2D/3D character controllers with dynamic collider deformation.',
        highlights: ['Dynamic CapsuleCollider deformation', 'ContinuousDynamic collision', 'SphereCast / BoxCast grounding', 'Physics.OverlapSphereNonAlloc'],
      },
      {
        name: 'Splines & Procedural Banking',
        lvl: 4,
        maxLvl: 5,
        desc: 'CinemachinePath distance evaluation with look-ahead tangent sampling.',
        highlights: ['Look-ahead tangent sampling (d+Δd)', 'InverseTransformPoint roll banking', 'Frustum viewport clamping', 'Dynamic impulse camera shakes'],
      },
    ],
  },
  {
    name: 'MULTIPLAYER & ACTIVE LEARNING',
    tag: 'CURRENTLY LEVELING UP',
    type: 'LEVELING',
    color: 'mustard',
    summary: 'Authoritative multiplayer Netcode, shader graph effects, and game feel polish.',
    skills: [
      {
        name: 'Unity Netcode (NGO & UTP)',
        lvl: 3,
        maxLvl: 5,
        desc: 'Authoritative multiplayer networking with client prediction and Lobby/Relay services.',
        highlights: ['Server & Client RPC event streams', 'ClientNetworkTransform prediction', 'NetworkVariables replication', 'SessionManager & disconnect recovery'],
      },
      {
        name: 'Game Feel, Juice & DOTween',
        lvl: 4,
        maxLvl: 5,
        desc: 'Micro-animations, hit-stop pauses, FOV warping, and procedural Inverse Kinematics.',
        highlights: ['Two-Bone Hand IK (WeaponHandIK)', 'Cinemachine FOV dynamic warp', 'DOTween UI & score multiplier', 'Shuriken particle VFX & impact sparks'],
      },
      {
        name: 'URP Shaders & Post-Processing',
        lvl: 4,
        maxLvl: 5,
        desc: 'Universal Render Pipeline 2D/3D, Volume post-processing, and Shader Graph.',
        highlights: ['Proximity-driven Vignette', 'Shader Graph custom effects', '2D Normal lights & Parallax', 'ACES tone mapping & Bloom'],
      },
    ],
  },
]

// ============================================================================
//  CAMPAIGN LOG / MILESTONES (Authentic Developer Journey)
// ============================================================================

export type CampaignQuest = {
  chapter: string
  title: string
  tag: 'SPAWN' | 'PROTOTYPE' | 'REFACTOR' | 'MAIN QUEST' | 'NEXT GOAL'
  tagColor: 'teal' | 'coral' | 'mustard'
  desc: string
  statBoost: string
}

export const campaignLog: CampaignQuest[] = [
  {
    chapter: 'ACT I: SPAWN POINT',
    title: 'First Scripts & "Guardian\'s Oath"',
    tag: 'SPAWN',
    tagColor: 'teal',
    desc: 'Wrote first C# scripts and built Guardian\'s Oath by following foundational tutorials. Learned core Unity component lifecycles, 2D physics, and basic enemy AI patrol loops. Ignited the obsession for gameplay engineering.',
    statBoost: '+40 C# Fundamentals, +35 2D Physics',
  },
  {
    chapter: 'ACT II: 3D MECHANIC LABS',
    title: 'Kinematics Labs: "Galaxy Strike" & "Royal Run"',
    tag: 'PROTOTYPE',
    tagColor: 'mustard',
    desc: 'Stepped into 3D gameplay engineering by building tutorial-driven prototypes: mastered Cinemachine spline rail navigation with procedural banking in Galaxy Strike, and infinite procedural chunk streaming with dynamic CapsuleCollider deformation in Royal Run.',
    statBoost: '+70 3D Vector Math, +65 Cinemachine Splines',
  },
  {
    chapter: 'ACT III: SYSTEMS MASTERY',
    title: 'Metroidvania Architecture: "Bravery (Quest 2D)"',
    tag: 'REFACTOR',
    tagColor: 'coral',
    desc: 'Engineered an advanced 2D Action-RPG prototype: deep-dived into 13+ state Hierarchical FSM combat, analytical parabolic ballistic trajectory math, tri-elemental reactions, and custom XOR-encrypted save persistence.',
    statBoost: '+90 HFSM Combat Design, +85 Encrypted Persistence',
  },
  {
    chapter: 'ACT IV: THE MULTIPLAYER FRONTIER',
    title: 'Original Flagship: "Shootopia" (Active Project)',
    tag: 'MAIN QUEST',
    tagColor: 'coral',
    desc: 'Advancing beyond tutorials to develop Shootopia, an original authoritative multiplayer 3D action arena shooter with Unity Netcode (NGO), Relay/Lobby matchmaking, client-predicted kinematic projectiles, two-bone Hand IK, and multi-mode game loops.',
    statBoost: '+100 Netcode Architecture, +95 Multiplayer State Sync',
  },
  {
    chapter: 'ACT V: THE NEXT EXPEDITION',
    title: 'Joining a Game Studio / Indie Team',
    tag: 'NEXT GOAL',
    tagColor: 'teal',
    desc: 'Seeking Gameplay Programmer, Systems Developer, and Associate/Junior Game Dev roles to engineer unforgettable multiplayer and single-player game worlds alongside ambitious teams.',
    statBoost: 'READY FOR NEW QUESTS ►',
  },
]

// ============================================================================
//  EQUIPPED GEAR & STATS (Character Sheet)
// ============================================================================

// ============================================================================
//  CHARACTER TRAITS, METRICS & EQUIPPED LOADOUT (Character Sheet)
// ============================================================================

export type GearItem = {
  slot: string
  name: string
  type: string
  buff: string
  desc: string
}

export type CharacterMetric = {
  label: string
  value: string
  sub: string
}

export type CharacterTrait = {
  id: string
  title: string
  archetype: 'ENGINEERING PHILOSOPHY' | 'GAME FEEL' | 'PROBLEM SOLVING' | 'LEARNING VELOCITY'
  tagColor: 'coral' | 'teal' | 'mustard'
  desc: string
  impact: string
}

export const characterMetrics: CharacterMetric[] = [
  { label: 'PLAYABLE BUILDS', value: '5', sub: '2D & 3D Prototypes' },
  { label: 'ENGINEERING FOCUS', value: '100%', sub: 'Mechanics & Feel' },
  { label: 'WORK PREFERENCE', value: 'REMOTE', sub: 'Open to Relocation' },
]

export const characterTraits: CharacterTrait[] = [
  {
    id: 'systems',
    title: 'Systems-First Architecture',
    archetype: 'ENGINEERING PHILOSOPHY',
    tagColor: 'coral',
    desc: 'Designs decoupled, modular components, ScriptableObject event channels, and strict interface contracts (IDamageable, ISaveable) rather than tangled monolithic scripts.',
    impact: 'Clean codebases that scale effortlessly without spaghetti dependencies',
  },
  {
    id: 'kinematics',
    title: 'Physical & Kinematic Game Feel',
    archetype: 'GAME FEEL',
    tagColor: 'teal',
    desc: 'Passionate about tactile controls: fine-tunes velocity curves, coyote time, jump buffering, slide deformation, and screen shake so moving the character feels responsive and satisfying.',
    impact: 'Zero "floaty" controls — gameplay feels snappy, crunchy, and alive',
  },
  {
    id: 'troubleshooter',
    title: 'Tenacious Bug & Math Hunter',
    archetype: 'PROBLEM SOLVING',
    tagColor: 'mustard',
    desc: 'Unravels complex physics and rendering edge-cases — solving reticle disparity on 3D curves with analytical trigonometry, and eliminating slide tunneling with continuous dynamic colliders.',
    impact: 'Resolves stubborn physics jitter, raycast lag, and math desyncs',
  },
  {
    id: 'velocity',
    title: 'Fast Prototyping & High Stamina',
    archetype: 'LEARNING VELOCITY',
    tagColor: 'teal',
    desc: 'Rapidly assimilates complex technical concepts (Netcode NGO, Timeline signals, URP volumes) and turns design concepts into working, playable vertical slices.',
    impact: 'Quick iteration cycles from mechanical idea to playable loop',
  },
]

export const equippedGear: GearItem[] = [
  {
    slot: 'MAIN IDE',
    name: 'JetBrains Rider & VS Code',
    type: 'Development Environment',
    buff: '+50 C# Refactoring Speed',
    desc: 'Equipped with lightning-fast static analysis, memory profiling, and non-alloc GC patterns.',
  },
  {
    slot: 'ENGINE',
    name: 'Unity 6 (URP & PhysX)',
    type: 'Core Platform',
    buff: '+45 Systems Velocity',
    desc: 'Primary engine for both 2D action metroidvanias and 3D multiplayer arena shooters.',
  },
  {
    slot: 'SAFETY',
    name: 'Git & GitHub Workflows',
    type: 'Version Control',
    buff: '+100 Panic Resistance',
    desc: 'Structured commit history, branch management, and LFS asset handling.',
  },
  {
    slot: 'COGNITION',
    name: 'Rapid Context & Systems Synthesis',
    type: 'Innate Perk',
    buff: '+2.0x Assimilation Velocity',
    desc: 'Rapidly grasps complex codebases, builds mental models connecting math and gameplay, and learns with relentless drive.',
  },
  {
    slot: 'STANDARD',
    name: 'The "Juicy" Rule',
    type: 'Innate Trait',
    buff: '+100 Tactile Response',
    desc: 'Refuses to call a mechanic done until player input, audio cues, and visual feedback click.',
  },
]

export const characterStats = [
  { label: 'ROLE', value: 'Gameplay & Systems Dev' },
  { label: 'PRIMARY ENGINE', value: 'Unity 6 / C#' },
  { label: 'WORKING STATUS', value: 'Open for Studio Roles' },
  { label: 'LOCATION', value: 'India · Global Remote' },
]

export const bioText =
  "Hi! I'm Sarthak Kanade — a game developer and systems programmer driven by the craft of building responsive, low-latency, and mechanically deep gameplay architectures. I specialize in C# gameplay systems, authoritative multiplayer networking (Unity NGO/UTP), Hierarchical Finite State Machines (HFSM), real-time ballistic kinematics, and juicy game feel polish. From engineered 2D Metroidvanias with encrypted persistence to high-mobility 3D multiplayer arena shooters, I turn complex math and clean architecture into unforgettable player experiences."

// ============================================================================
//  CONTACT LINKS & NPC DIALOGUE TREE
// ============================================================================

export const contactLinks = [
  { label: 'Email', value: 'mailto:hello@sarthakkanade.dev', desc: 'Direct electronic transmission' },
  { label: 'GitHub', value: 'https://github.com/SarthakKanade', desc: 'Inspect open-source code repositories' },
  { label: 'LinkedIn', value: 'https://linkedin.com/in/sarthak-kanade', desc: 'Professional network & recommendations' },
  { label: 'itch.io', value: 'https://sarthakkanade.itch.io', desc: 'Playable game prototypes and vertical slices' },
]

export const npcDialogOptions = [
  {
    id: 'recruit',
    choice: '⚔️ "We have an open Game Dev / Gameplay Programmer quest for you!"',
    response:
      'Quest Accepted! I am actively looking for Gameplay Programmer, Systems Developer, and Associate/Junior Game Dev roles. Let us connect via email or LinkedIn!',
    actionText: 'TRANSMIT EMAIL NOW',
    actionHref: 'mailto:hello@sarthakkanade.dev',
  },
  {
    id: 'collab',
    choice: '🎮 "Want to discuss multiplayer netcode, systems architecture, or collaborate?"',
    response:
      'Awesome! I love discussing netcode architecture, state machines, and ballistic kinematics. Check out my GitHub repositories or drop me a direct message.',
    actionText: 'EXPLORE GITHUB REPOS',
    actionHref: 'https://github.com/SarthakKanade',
  },
  {
    id: 'code',
    choice: '📜 "I want to inspect your source code & architectural patterns."',
    response:
      'Transparency is key! You can explore all 5 of my GitHub repositories to inspect C# Netcode scripts, HFSM controllers, ballistic trajectory predictors, and encrypted save systems.',
    actionText: 'OPEN GITHUB PROFILE',
    actionHref: 'https://github.com/SarthakKanade',
  },
]
