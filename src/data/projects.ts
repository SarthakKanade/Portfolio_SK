// ============================================================================
//  OVERWORLD DATA MATRIX — Sarthak Kanade Portfolio Data
//  Authentic Project Records, Systems Engineering, Skill Tree & Campaign Journey
// ============================================================================

import coverShootopia from '../assets/art/project-shootopia.jpg'
import coverCtrlHeart from '../assets/art/ctrl-heart.jpg'
import coverBravery from '../assets/art/bravery.png'
import coverGalaxyStrike from '../assets/art/GalaxyStrike.png'
import coverRumbleRun from '../assets/art/RumbleRun.png'
import coverGuardiansOath from '../assets/art/GardiansOath.png'

export type Project = {
  id: string
  title: string
  status: 'IN DEVELOPMENT' | 'COMPLETED' | 'LAUNCHED (v1.0)' | 'PLAYABLE SLICE'
  questType: 'MAIN QUEST' | 'SYSTEM PROTOTYPE' | 'MECHANIC LAB' | 'FIRST PROTOTYPE' | 'GAME JAM'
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
  // ---------- 01: LAUNCHED ORIGINAL 3D MULTIPLAYER FLAGSHIP - SHOOTOPIA ----------
  {
    id: 'shootopia',
    title: 'SHOOTOPIA',
    status: 'LAUNCHED (v1.0)',
    questType: 'MAIN QUEST',
    category: '3D',
    genre: 'Multiplayer 3D Action Arena Shooter',
    engine: 'Unity 6 (URP / NGO / UGS)',
    role: 'Lead Gameplay & Network Programmer',
    year: '2026 — v1.0 LAUNCH',
    cover: coverShootopia,
    tagline: 'Fast-paced chaotic 3D multiplayer arena shooter launched with v1.0 on itch.io & GitHub — NGO netcode, UGS matchmaking, LAN discovery, and elemental ballistics.',
    description:
      'Shootopia is a free, fast-paced 3D multiplayer third-person arena shooter built for pure fun and chaotic game nights with friends. Launched with Version 1 (v1.0) cross-platform builds across WebGL, Windows, macOS, and Android. Engineered from scratch with Unity 6 (6000.3.9f1) and Universal Render Pipeline (URP), utilizing Netcode for GameObjects (NGO 2.13.0) and Unity Transport (UTP) with Unity Gaming Services (UGS) Relay & Lobby for frictionless zero-port-forward matchmaking, alongside UDP local LAN discovery. Features 10-player rooms across Free-For-All (FFA) and Team Deathmatch (TDM), two handcrafted maps (Inferno Arena & The Gas Station), and an inventive elemental arsenal including Freeze Guns, Flame Guns, Void Blasters, and TrickShot Guns.',
    built: [
      'Authoritative Multiplayer Architecture & UGS Matchmaking: Integrated Unity Netcode for GameObjects (NGO 2.13.0) with Unity Transport (UTP), UGS Relay, and Lobby services to enable instant room code joining without port forwarding, alongside a custom UDP LAN discovery manager (LanDiscoveryManager) for offline local multiplayer.',
      'Client-Side Prediction & Lag-Compensated Ballistics: Implemented ClientNetworkTransform for responsive local movement and camera-relative strafing, paired with server-validated hit registration, lag compensation buffers, and non-allocating physics queries (Physics.OverlapSphereNonAlloc) for fair, jitter-free projectile exchanges.',
      'Modular Arsenal & Elemental Mechanics: Engineered modular weapon architectures (WeaponSO) featuring distinct ballistic profiles: Freeze Gun (cryogenic solid-ice freezing), Flame Gun (continuous burn DoT), Void Blaster (gravitational singularity pull & implosion), TrickShot Gun (specular plasma bounces), Sniper Rifle, and deployable shields.',
      'Dual Map Ecosystem & Environmental Hazards: Designed and optimized two distinct combat battlegrounds: Inferno Arena (Sector Alpha: vertical jump pads suspended over instant-knockout molten lava) and The Gas Station (tactical cover, elevated rooftop vantage points, and combustible fuel pumps).',
      'Multi-Mode Game Loops & Scalable UI Toolkit: Built 10-player room lifecycle managers supporting Free-For-All (FFA) and Team Deathmatch (TDM), paired with hardware-accelerated Unity UI Toolkit (UXML/USS) responsive HUDs, kill-feed broadcasts, and GlobalObjectPool memory management ensuring locked 60+ FPS across WebGL and mobile.',
    ],
    challenge:
      'Delivering smooth, authoritative 10-player multiplayer across both low-friction browser WebGL and native mobile/desktop platforms without desync or garbage collection stutters. Solved by implementing global object pooling (GlobalPoolManager) for projectiles and VFX, server-validated RPC hit confirmation with client-side extrapolation, and adaptive device profiling (DeviceProfileManager) to dynamically adjust graphic fidelity and touch layouts.',
    tech: [
      'Unity 6 (6000.3.9f1)',
      'C#',
      'Netcode for GameObjects (NGO)',
      'Unity Transport (UTP)',
      'UGS Relay & Lobby',
      'LAN Discovery (UDP)',
      'Universal RP 17.3',
      'Unity UI Toolkit (UXML/USS)',
      'New Input System',
      'Cinemachine 3',
      'VFX Graph & Shader Graph',
      'Global Object Pooling',
      'WebGL / Mobile / PC',
    ],
    outcome:
      'Version 1 (v1.0) launched and live on itch.io and GitHub Releases, supporting 10-player WebGL browser play and standalone desktop/Android downloads with dedicated FFA & TDM modes.',
    link: 'https://mastersk.itch.io/shootopia',
    github: 'https://github.com/SarthakKanade/Shootopia',
  },

  // ---------- 02: GAME JAM PROTOTYPE - CTRL + HEART ----------
  {
    id: 'ctrl-heart',
    title: 'CTRL + HEART',
    status: 'COMPLETED',
    questType: 'GAME JAM',
    category: '2D',
    genre: 'Autonomic Dating Sim × Real-Time RTS Command Center',
    engine: 'Unity 6 (URP 2D)',
    role: 'Solo Developer (Game Jam)',
    year: '2026',
    cover: coverCtrlHeart,
    tagline: 'Balance your internal organs. Steady your pulse. Win Maya\'s heart — an experimental autonomic dating sim where dialogue emerges from real-time organ management.',
    description:
      'CTRL+HEART is an experimental Autonomic Dating Sim × Real-Time Emotional Command Center developed solo for a game jam using Unity 6 URP. In CTRL+HEART, you never choose dialogue options from a menu; spoken words are the automatic, emergent readout of whatever emotional balance your real-time organ management produces. While navigating a high-stakes first date at an outdoor café with Maya, players manage five anatomical organ nodes (Brain, Lungs, Heart, Voice, Body) and route four emotional affects (Calm, Anxiety, Confidence, Attraction) under disciplined 20-second RTS time pressure to prevent Autonomic Meltdown and guide conversational chemistry across 10 complete date slots.',
    built: [
      '30-Second Disciplined Turn Loop: Orchestrated a tri-phase state loop: Phase 1 (20s real-time RTS organ intervention under dynamic social stress), Phase 2 (5s organ dominance evaluation and emergent spoken line trigger), and Phase 3 (5s Maya micro-expression reaction & connection delta).',
      '5-Node Anatomical Architecture & Resource Depletion: Engineered 5 interconnected organ nodes with cascading failure thresholds: Brain (generates Focus, unlocks complex answers), Lungs (generates Oxygen for affect deployment), Heart (modulates Composure against Meltdown defeat), Voice (regulates vocal delivery), and Body (physical posture & freeze overrides).',
      'Mathematical Emotional Mixture Engine: Built a mathematical blending algorithm detecting compound psychological states when two affects are within 15 percentage points of each other with >25% influence (e.g. Calm+Confidence → Controlled Charm, Anxiety+Confidence → Nervous Bravado, Calm+Attraction → Vulnerable Sincerity), enabling 10 distinct spoken states per scenario.',
      'Massive 920+ Line Authored Narrative Matrix: Structured content in pure C# data tables (FullDateContent.cs) without runtime JSON dependencies, featuring 10 conversation slots, 40 adaptive scenarios across 4 connection tiers, 440 player spoken lines, and 440 bespoke Maya reactions synced with 38 character animation sheets.',
      'Dynamic Ending Resolution & Audio Feedback: Multi-branching conclusion evaluator assessing final Connection tiers and Composure survival across 5 distinct narrative endings (Second Date Confirmed, The Maybe Zone, Awkward Ending, Date Collapse, and Internal Meltdown), paired with procedural heartbeat SFX and reactive café BGM.',
    ],
    challenge:
      'Designing an intuitive real-time drag-and-drop emotional routing pipeline that feels responsive under strict 20-second timers while preventing mathematical mixture evaluation jitter and maintaining seamless synchronization with 38 sprite animation states. Solved with a decoupled pure C# state evaluation engine, procedural UI drag controllers, and deterministic priority resolution.',
    tech: [
      'Unity 6 (6000.3.9f1)',
      'C# (.NET Standard)',
      'Universal RP 2D',
      'Pixel Art & Sprite Rigging',
      'Mathematical Mixture Engine',
      'Event-Driven State Architecture',
      'New Input System',
      'Procedural UI Toolkit',
      'AudioFeedbackManager',
      'WebGL / itch.io Pipeline',
      'Git LFS',
    ],
    outcome:
      'Designed, built, and shipped solo to itch.io for a game jam, featuring 10 conversational slots, 40 dynamic scenarios, 440 spoken lines, 440 bespoke Maya reactions, and 5 distinct narrative endings.',
    link: 'https://mastersk.itch.io/ctrl-heart',
    github: 'https://github.com/SarthakKanade/CTRL-Heart',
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
    tagline: 'Advanced 2D Metroidvania prototype with modular HFSM combat, ballistic parabolic sword throws, and XOR-encrypted persistence.',
    description:
      'An advanced 2D Metroidvania Action-RPG prototype built by following and expanding upon comprehensive course architecture to master complex game systems: a modular hierarchical finite state machine, component-based entity architecture, kinematic ballistic trajectories, and ScriptableObject-driven data containers.',
    built: [
      'Hierarchical Finite State Machine (HFSM) Combat: Decoupled FSM controlling player states (combo chaining, air combat, wall jumps/slides, counter-attacks, domain expansion) and multi-tiered boss AI with predictive spellcasting and parry windows (ICounterable, IDamageable).',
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
      'Feature-complete vertical slice prototype stage with playable multi-dungeon progression, interactive NPC/quest pipelines, and fully implemented multi-phase boss encounters.',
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
      'Cinematic Timeline Narrative & Decoupled HUD: Synchronized procedural stage progression using Unity Timeline playable assets with Signal Emitters/Receivers for dialogue subtitles and wave triggers, paired with Observer UnityEvent<float> health dispatching for dynamic UI fill bars.',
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

  // ---------- 04: COMPLETED 3D RUNNER PROTOTYPE - RUMBLE RUN ----------
  {
    id: 'rumble-run',
    title: 'RUMBLE RUN',
    status: 'COMPLETED',
    questType: 'MECHANIC LAB',
    category: '3D',
    genre: '3D Endless Arcade Runner',
    engine: 'Unity 6 (URP 3D)',
    role: 'Gameplay & Physics Programmer',
    year: '2025',
    cover: coverRumbleRun,
    tagline: '3D endless runner prototype with dynamic slide collider deformation, chunk pooling, and predatory pursuit AI.',
    description:
      'A high-octane 3D endless arcade runner prototype built while mastering 3D PhysX, procedural chunk streaming, and predatory AI behavior. Features responsive melee combat, procedural medieval environments, dynamic predator pursuit AI, and cinematic camera feedback.',
    built: [
      'Physics-Driven 3D Locomotion & Dynamic Slide Deformation: 3D character controller with real-time CapsuleCollider deformation during slides (halving height while mathematically recalculating center offsets), SphereCast grounding with Y-velocity normalization, and animation-synced BoxCast melee sweeps.',
      'Procedural Chunk Streaming & Dynamic Difficulty Scaling: Endless modular world generation featuring seamless chunk instantiation, recycling, and frustum culling, driven by progressive speed acceleration curves v(t) = clamp(v0 + a*t, vmin, vmax) and deterministic checkpoints.',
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
      'Tilemap World & Arena Design: Implemented 2D Tilemap grid layers with CompositeColliders for smooth wall collisions and navigable dungeon arenas.',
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
//  Organized by Core Systems Architecture & Active Technical Focus
// ============================================================================

export type SkillItem = {
  name: string
  desc: string
  highlights: string[]
}

export type SkillBranch = {
  name: string
  tag: string
  statusBadge: string
  color: 'coral' | 'teal' | 'mustard'
  summary: string
  skills: SkillItem[]
}

export const skillBranches: SkillBranch[] = [
  {
    name: 'ENGINE & ARCHITECTURE',
    tag: 'CORE LOADOUT',
    statusBadge: 'HANDS-ON EXPERIENCE',
    color: 'coral',
    summary: 'Solid understanding of Unity engine architecture, modular state machines, and clean component decoupling.',
    skills: [
      {
        name: 'Hierarchical State Machines (HFSM)',
        desc: 'Decoupled, modular state-driven combat & locomotion architectures.',
        highlights: ['Combo chaining & i-frames', 'Locomotion & air states', 'Boss phase AI state trees', 'State exit behaviors (SMB)'],
      },
      {
        name: 'Component & Data Architecture',
        desc: 'Scalable ScriptableObject data containers, observer events, and interface contracts.',
        highlights: ['ScriptableObject architecture', 'Action<T> event channels', 'Interface contracts (IDamageable)', 'Dirty-flag lazy evaluation'],
      },
      {
        name: 'Character Controllers & PhysX',
        desc: '2D/3D character controllers with dynamic collider deformation and grounding checks.',
        highlights: ['SphereCast / BoxCast grounding', 'ContinuousDynamic collision', 'CapsuleCollider dynamic sizing', 'Physics.OverlapSphereNonAlloc'],
      },
      {
        name: 'Data Persistence & Save Systems',
        desc: 'Interface-driven (ISaveable) save/load architecture with JSON serialization and encryption.',
        highlights: ['XOR bitwise data encryption', 'JSON serialization', 'PlayerPrefs score persistence', 'Serializable dictionaries'],
      },
      {
        name: 'Unity Lifecycle & Input Pipeline',
        desc: 'New Input System event actions and strict Update vs FixedUpdate lifecycle handling.',
        highlights: ['New Input System action maps', 'Physics vs frame timing', 'Event-driven UI updates', 'Custom Gizmos & debugging'],
      },
    ],
  },
  {
    name: 'GAMEPLAY SYSTEMS & FEEL',
    tag: 'GAMEPLAY MECHANICS',
    statusBadge: 'APPLIED IN PROJECTS',
    color: 'teal',
    summary: 'Kinematic trajectory math, Cinemachine spline navigation, tactile juice & game feel, and modular chunk pooling.',
    skills: [
      {
        name: 'Ballistic Kinematics & Trajectory',
        desc: 'Real-time analytical parabolic arc calculation and vector reflection ricochets.',
        highlights: ['Parabolic curve projection p(t)', 'Vector reflection ricochets', 'Screen-to-World 3D convergence', 'Quaternion Slerp/Lerp damping'],
      },
      {
        name: 'Cinemachine & Spline Navigation',
        desc: 'CinemachinePath distance evaluation with look-ahead tangent sampling and 6-DOF impulses.',
        highlights: ['Spline tangent look-ahead', 'InverseTransformPoint banking', 'Frustum viewport clamping', 'Dynamic impulse camera shakes'],
      },
      {
        name: 'Game Feel, Juice & Polish',
        desc: 'Micro-animations, hit-stop pauses, FOV warping, and tactile control response.',
        highlights: ['Coyote time & jump buffers', 'Cinemachine dynamic FOV warp', 'DOTween UI & score multiplier', 'Squash & stretch deformation'],
      },
      {
        name: 'Procedural World & Chunk Pooling',
        desc: 'Endless modular world generation, memory-friendly object pooling, and trigger volumes.',
        highlights: ['Modular chunk instantiation', 'Frustum culling & recycling', 'Speed acceleration curves', 'Deterministic checkpoints'],
      },
      {
        name: 'Particle VFX & Audio Dispatching',
        desc: 'Visual effect lifecycles, collision sparks, and event-triggered audio soundscapes.',
        highlights: ['Shuriken particle impact VFX', 'OnParticleCollision triggers', 'Web Audio / uGUI sound events', '2D Normal dynamic lights'],
      },
    ],
  },
  {
    name: 'ADVANCED & MULTIPLAYER',
    tag: 'ADVANCED R&D',
    statusBadge: 'ACTIVELY LEARNING',
    color: 'mustard',
    summary: 'Authoritative multiplayer Netcode, cross-platform mobile architecture, custom URP shader graphs, and procedural IK.',
    skills: [
      {
        name: 'Unity Netcode (NGO & UTP)',
        desc: 'Authoritative multiplayer networking with client prediction and Lobby/Relay services.',
        highlights: ['Server & Client RPC event streams', 'ClientNetworkTransform prediction', 'NetworkVariables replication', 'SessionManager & disconnect recovery'],
      },
      {
        name: 'Network State & Matchmaking',
        desc: 'Session management, connection state recovery, and multiplayer arena game loops.',
        highlights: ['Unity Relay & Lobby integration', 'Multi-mode game loops', 'Latency compensation awareness', 'Matchmaking queue handling'],
      },
      {
        name: 'Cross-Platform & Mobile Optimization',
        desc: 'Multi-platform target architecture, touch controls, and performance budgeting.',
        highlights: ['Touch input adaptations', 'Asset bundle optimization', 'Draw-call & memory budgeting', 'WebGL & mobile considerations'],
      },
      {
        name: 'URP Shaders & Post-Processing',
        desc: 'Universal Render Pipeline 2D/3D, Volume post-processing, and Shader Graph.',
        highlights: ['Proximity-driven Vignette', 'Shader Graph custom effects', '2D Normal lights & Parallax', 'ACES tone mapping & Bloom'],
      },
      {
        name: 'Procedural Inverse Kinematics (IK)',
        desc: 'Two-Bone IK weapon stabilization, dynamic aiming convergence, and posture alignment.',
        highlights: ['Two-Bone Hand IK (WeaponHandIK)', 'Aim target convergence', 'Dynamic weapon positioning', 'Animation rigging integration'],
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
    statBoost: 'C# Component Lifecycles & 2D Physics Systems',
  },
  {
    chapter: 'ACT II: 3D MECHANIC LABS',
    title: 'Kinematics Labs: "Galaxy Strike" & "Rumble Run"',
    tag: 'PROTOTYPE',
    tagColor: 'mustard',
    desc: 'Stepped into 3D gameplay engineering by building tutorial-driven prototypes: mastered Cinemachine spline rail navigation with procedural banking in Galaxy Strike, and infinite procedural chunk streaming with dynamic CapsuleCollider deformation in Rumble Run.',
    statBoost: '3D Vector Kinematics & Cinemachine Spline Pipelines',
  },
  {
    chapter: 'ACT III: SYSTEMS MASTERY',
    title: 'Metroidvania Architecture: "Bravery (Quest 2D)"',
    tag: 'REFACTOR',
    tagColor: 'coral',
    desc: 'Engineered an advanced 2D Action-RPG prototype: deep-dived into Hierarchical FSM combat, analytical parabolic ballistic trajectory math, tri-elemental reactions, and custom XOR-encrypted save persistence.',
    statBoost: 'HFSM Combat Architecture & XOR Save Data Persistence',
  },
  {
    chapter: 'ACT IV: FLAGSHIP LAUNCH & JAM EXPERIMENT',
    title: 'Flagship Launch: "Shootopia v1.0" & Game Jam: "CTRL + HEART"',
    tag: 'MAIN QUEST',
    tagColor: 'coral',
    desc: 'Shipped two original titles beyond course tutorials: launched Version 1 of Shootopia (our main quest 3D multiplayer arena shooter with Unity 6 NGO, UGS Relay/Lobby, and LAN discovery), alongside CTRL+HEART (an inventive game jam prototype exploring autonomic dating sim mechanics and emergent emotional mixture evaluation).',
    statBoost: 'Authoritative NGO Multiplayer & Game Jam Prototyping',
  },
  {
    chapter: 'ACT V: THE NEXT EXPEDITION',
    title: 'Joining a Game Studio / Indie Team',
    tag: 'NEXT GOAL',
    tagColor: 'teal',
    desc: 'Seeking Gameplay Programmer, Systems Developer, and Associate/Junior Game Dev roles to engineer unforgettable multiplayer and single-player game worlds alongside ambitious teams.',
    statBoost: 'Ready for Gameplay & Systems Engineering Roles ►',
  },
]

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
  { label: 'PROTOTYPES & GAMES', value: '6', sub: '2D & 3D WebGL / PC' },
  { label: 'PRIMARY TOOLING', value: 'Unity & C#', sub: 'URP, PhysX & Netcode' },
  { label: 'OPPORTUNITY FOCUS', value: 'OPEN', sub: 'Gameplay & Systems Dev' },
]

export const characterTraits: CharacterTrait[] = [
  {
    id: 'systems',
    title: 'Systems & Component Architecture',
    archetype: 'ENGINEERING PHILOSOPHY',
    tagColor: 'coral',
    desc: 'Builds decoupled, modular game systems with ScriptableObject event channels and strict interface contracts (IDamageable, ISaveable) rather than monolithic spaghetti scripts.',
    impact: 'Clean codebases that scale smoothly across 2D & 3D game loops',
  },
  {
    id: 'kinematics',
    title: 'Responsive Game Feel & Polish',
    archetype: 'GAME FEEL',
    tagColor: 'teal',
    desc: 'Passionate about tactile controls: fine-tunes velocity curves, coyote time, jump buffering, slide deformation, screen shake, and squash & stretch so moving the character feels snappy and satisfying.',
    impact: 'Zero sluggish or floaty controls — mechanics feel crunchy and alive',
  },
  {
    id: 'troubleshooter',
    title: 'Physics, Kinematics & Math Debugging',
    archetype: 'PROBLEM SOLVING',
    tagColor: 'mustard',
    desc: 'Enjoys unraveling tricky physics and gameplay bugs — solving reticle disparity on 3D curves with analytical trigonometry, eliminating collider tunneling, and calculating parabolic trajectory curves.',
    impact: 'Resolves stubborn physics jitter, raycast lag, and math desyncs',
  },
  {
    id: 'velocity',
    title: 'Continuous Learning & Fast Prototyping',
    archetype: 'LEARNING VELOCITY',
    tagColor: 'teal',
    desc: 'Loves exploring new technical challenges (authoritative Netcode NGO, Cinemachine splines, custom URP shader graphs) and turning mechanical concepts into playable vertical slice prototypes in free time.',
    impact: 'Rapid iteration cycles from gameplay idea to playable loop',
  },
]

export const equippedGear: GearItem[] = [
  {
    slot: 'LANGUAGE',
    name: 'C# Scripting',
    type: 'Primary Language',
    buff: 'OOP & Systems Design',
    desc: 'Core language for gameplay architectures, memory-conscious scripting, interfaces, and clean component decoupling.',
  },
  {
    slot: 'ENGINE',
    name: 'Unity (URP & PhysX)',
    type: 'Core Platform',
    buff: '2D & 3D Pipeline',
    desc: 'Primary engine for building responsive 2D action mechanics and 3D gameplay prototypes.',
  },
  {
    slot: 'SAFETY',
    name: 'Git & GitHub Workflows',
    type: 'Version Control',
    buff: 'Structured History & LFS',
    desc: 'Clean commit history, branch management, and transparent open-source code repositories.',
  },
  {
    slot: 'ARCHITECTURE',
    name: 'ScriptableObjects & Interfaces',
    type: 'Architecture Pattern',
    buff: 'Decoupled Systems',
    desc: 'Scalable event channels, modular data containers, and interface-driven persistence.',
  },
  {
    slot: 'STANDARD',
    name: 'Tactile Game Feel',
    type: 'Design Principle',
    buff: 'Snappy Input Response',
    desc: 'Ensures player inputs, visual juice, camera shakes, and audio cues click together seamlessly.',
  },
]

export const characterStats = [
  { label: 'ROLE', value: 'Gameplay & Systems Dev' },
  { label: 'PRIMARY ENGINE', value: 'Unity / C#' },
  { label: 'WORKING STATUS', value: 'Open for Roles & Projects' },
  { label: 'LOCATION', value: 'India · Global Remote' },
]

export const bioText =
  "Hi! I'm Sarthak Kanade — a game developer who loves building games and exploring gameplay mechanics in Unity. I spend my free time prototyping 2D and 3D projects, working with C# scripting, and polishing game feel to make mechanics responsive and fun. I'm always eager to learn, improve my systems design, and work on exciting game projects alongside creative teams."

// ============================================================================
//  CONTACT LINKS & NPC DIALOGUE TREE
// ============================================================================

export const RESUME_LINK =
  'https://drive.google.com/drive/folders/1z9Wgut42W4bWDWRU_XfjBHxJUPQ3hF4P?usp=sharing'

export type ContactLink = {
  label: string
  value: string
  desc: string
  badge?: string
}

export const contactLinks: ContactLink[] = [
  {
    label: 'Resume',
    value: RESUME_LINK,
    desc: 'Google Drive · ATS Resume & Dossier',
    badge: 'DRIVE',
  },
  {
    label: 'Email',
    value: 'mailto:sarthakkanade527@gmail.com',
    desc: 'Direct transmission & job inquiries',
    badge: 'DIRECT',
  },
  {
    label: 'LinkedIn',
    value: 'https://www.linkedin.com/in/sarthak-kanade-330240320/',
    desc: 'Connect & professional network',
    badge: 'CONNECT',
  },
  {
    label: 'GitHub',
    value: 'https://github.com/SarthakKanade',
    desc: 'Inspect open-source code repositories',
    badge: 'CODE',
  },
]

export type NpcDialogOption = {
  id: string
  choice: string
  response: string
  actionText: string
  actionHref: string
  secondaryActionText?: string
  secondaryActionHref?: string
}

export const npcDialogOptions: NpcDialogOption[] = [
  {
    id: 'recruit',
    choice: '⚔️ "We have an open Game Dev / Gameplay Programmer quest for you!"',
    response:
      'Quest Accepted! I am actively looking for Gameplay Programmer, Systems Developer, and Associate/Junior Game Dev roles. You can view my complete resume on Google Drive or send me an email directly!',
    actionText: 'TRANSMIT EMAIL NOW',
    actionHref: 'mailto:sarthakkanade527@gmail.com?subject=Game%20Dev%20Opportunity',
    secondaryActionText: 'VIEW RESUME [DRIVE] ↗',
    secondaryActionHref: RESUME_LINK,
  },
  {
    id: 'resume',
    choice: '📄 "Can I inspect your official Resume / CV & Credentials?"',
    response:
      'Access granted! My full resume dossier is hosted on Google Drive, complete with ATS-friendly formatting, systems engineering breakdowns, and technical prototype summaries.',
    actionText: 'ACCESS RESUME ON DRIVE ↗',
    actionHref: RESUME_LINK,
    secondaryActionText: 'EMAIL SARTHAK',
    secondaryActionHref: 'mailto:sarthakkanade527@gmail.com',
  },
  {
    id: 'shootopia',
    choice: '🚀 "Tell me about Shootopia v1.0 and your multiplayer netcode architecture."',
    response:
      'Shootopia is my original 3D multiplayer arena shooter launched with Version 1 on itch.io and GitHub! Powered by Unity 6 NGO + UTP, UGS Relay & Lobby matchmaking, local UDP LAN discovery, client-predicted kinematic projectiles, and 10-player FFA/TDM matches.',
    actionText: 'PLAY SHOOTOPIA ON ITCH.IO ↗',
    actionHref: 'https://mastersk.itch.io/shootopia',
    secondaryActionText: 'INSPECT GITHUB REPO ↗',
    secondaryActionHref: 'https://github.com/SarthakKanade/Shootopia',
  },
  {
    id: 'ctrl-heart',
    choice: '❤️ "Tell me about CTRL + HEART and your game jam prototype."',
    response:
      'CTRL+HEART was designed and coded solo for a game jam using Unity 6 URP! I wanted to test an unconventional mechanic: instead of menu dialogue, words emerge dynamically from routing 4 emotional affects across 5 anatomical organ nodes under strict 20-second timers.',
    actionText: 'PLAY CTRL+HEART ON ITCH.IO ↗',
    actionHref: 'https://mastersk.itch.io/ctrl-heart',
    secondaryActionText: 'INSPECT GITHUB REPO ↗',
    secondaryActionHref: 'https://github.com/SarthakKanade/CTRL-Heart',
  },
  {
    id: 'collab',
    choice: '🤝 "Let\'s connect on LinkedIn for networking, collaboration, or gamedev discussion!"',
    response:
      'I would love to connect! Feel free to send a connection request on LinkedIn to discuss game systems, gameplay prototypes, or collaboration opportunities.',
    actionText: 'CONNECT ON LINKEDIN ↗',
    actionHref: 'https://www.linkedin.com/in/sarthak-kanade-330240320/',
    secondaryActionText: 'SEND EMAIL MESSAGE',
    secondaryActionHref: 'mailto:sarthakkanade527@gmail.com',
  },
  {
    id: 'code',
    choice: '📜 "I want to inspect your source code & architectural patterns."',
    response:
      'Transparency is key! You can explore all 6 of my GitHub repositories to inspect C# Netcode scripts, emergent autonomic systems, HFSM controllers, ballistic trajectory predictors, and XOR-encrypted save systems.',
    actionText: 'OPEN GITHUB PROFILE ↗',
    actionHref: 'https://github.com/SarthakKanade',
    secondaryActionText: 'VIEW RESUME [DRIVE] ↗',
    secondaryActionHref: RESUME_LINK,
  },
  {
    id: 'coffee',
    choice: '☕ "Can we schedule a quick coffee chat / call to talk games & engineering?"',
    response:
      'I am always enthusiastic about chatting about game feel, gameplay mechanics, and technical architectures. Drop me a line anytime to set up a virtual coffee chat or call!',
    actionText: 'START EMAIL CONVERSATION',
    actionHref: 'mailto:sarthakkanade527@gmail.com?subject=Coffee%20Chat%20/%20Game%20Dev%20Discussion',
    secondaryActionText: 'CONNECT ON LINKEDIN ↗',
    secondaryActionHref: 'https://www.linkedin.com/in/sarthak-kanade-330240320/',
  },
]

