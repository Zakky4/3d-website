# 3D Web Site Concept & Outline

## 1. Concept: "The Artifact" (Next-Gen Computing Core)
*   **Visual Identity**: Cyberpunk/Future Tech. Dark void aesthetics with neon cyan and magenta accents.
*   **Core Experience**: The user scrolls to explore a mysterious, high-tech geometric core ("The Artifact"). As they scroll, the object disassembles and rotates, revealing internal details.
*   **Techniques**:
    *   **React Three Fiber (R3F)** for declarative scene management.
    *   **PBR Materials**: Transmission, Roughness, and Metalness for realistic glass and metal looks.
    *   **Post-Processing**: Bloom for neon glow, Noise for film grain texture.
    *   **ScrollControls**: Syncing HTML DOM scroll position with 3D camera/object transforms.

## 2. Site Structure (Outline)

*   **Scene 1: The Awakening (Hero)**
    *   **3D**: The Artifact is closed, floating in a void. Gentle breathing animation.
    *   **UI**: Large typographic title "NEON GENESIS". "Scroll to Explore" indicator.
    *   **Interaction**: Mouse move affects camera parallax.

*   **Scene 2: Deconstruction (Features)**
    *   **3D**: The Artifact splits into rings/segments. Camera zooms in.
    *   **UI**: Feature breakdown (e.g., "Quantum Processing", "Zero Latency").
    *   **Tech**: `useScroll` hook maps scroll range (0.3 - 0.6) to mesh expansion.

*   **Scene 3: Integration (Specs)**
    *   **3D**: Object spins rapidly and reforms into a wireframe or hologram state.
    *   **UI**: Grid layout of technical specifications. Call to Action (CTA).
    *   **Tech**: Material transition (opacity/wireframe).

## 3. Tech Stack
*   React 18 + TypeScript
*   Three.js + React Three Fiber + Drei
*   Tailwind CSS (Styling)
*   Framer Motion (UI transitions)
