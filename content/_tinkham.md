<p class="lede">A companion for Michael Tinkham's <i>Introduction to Superconductivity</i>, second edition. For each of his 11 chapters: what it's about, what to take from it, where the difficulty lies, and which lessons of this course teach the same topics with programs and exercises.</p>

**How to use it.** Do the lessons listed under a chapter first, then read the chapter. The notes are written for this course and don't replace the book. Tinkham uses Gaussian units, and this course uses SI. The box below helps to translate.

:::note From Tinkham's units to SI
In Gaussian units $\mathbf B=\mathbf H+4\pi\mathbf M$, the condensation energy is $H_c^2/8\pi$, and the flux quantum is $hc/2e=2.07\times10^{-7}$ G cm². To translate: replace $H^2/8\pi$ by $B^2/2\mu_0$ and $hc/2e$ by $h/2e$. Remember that $10^4$ G $=1$ T. Lengths such as $\lambda$ and $\xi$, and the numbers $\kappa$ and $1/\sqrt2$, are the same in both systems.
:::

### 1
A dozen pages that sketch the whole subject: the basic phenomena, London's equations, Pippard's length, the energy gap, Ginzburg–Landau theory, type II superconductors, phase and pairs, and high-temperature superconductors. Read it twice, once at the start and once at the end.
take: the two lengths λ and ξ, and the fact that one phase describes the whole sample
hard: nothing is derived yet. Treat it as a map.

### 2
Everything that follows from London's equation alone. Screening in slabs and wires, critical currents of wires, films and strips in perpendicular fields, the intermediate state and high-frequency behaviour. It's the engineering core of type I behaviour.
take: how to solve London's equation for a given shape, and why shape matters so much
hard: fields of thin strips and the laminar model. Work through modules 6 and 7 with the widgets first.

### 3
The microscopic theory in one long chapter: Cooper pairs, the BCS state by variation and by canonical transformation, finite temperature, tunnelling, coherence factors, electrodynamics and the penetration depth.
take: the gap equation, the energies of excitations, the density of states and the case I and case II coherence factors
hard: the electrodynamic response near the end. Do modules 16 to 18 slowly, then 19, then return to it.

### 4
The heart of the book. Free energy, the two equations, the two lengths, wall energy, critical currents of thin wires and films, flux quantisation and Little–Parks, the linearised equation, nucleation in bulk and at surfaces, films at any angle, and the Abrikosov state.
take: κ = 1/√2 as the border between type I and type II, and Bc2 as a lowest Landau level
hard: keeping track of normalised units. The solver in module 8 lets you check every limit by computer.

### 5
Vortices in detail: a single line, the lower critical field, interactions, magnetisation curves, flux flow, pinning, creep, the critical state, and superconducting magnets with their losses and stability.
take: line energy, flux-flow resistance and Bean's critical state
hard: creep and flux jumps, where several effects act together. Module 14 and its simulator help.

### 6
The Josephson relations, junctions with resistance and capacitance, magnetic fields, extended junctions, SQUIDs, arrays and detectors.
take: the washboard picture and the interference patterns
hard: SNS links and the damping regimes. Use the RCSJ widget in module 23.

### 7
Small junctions, where charge and phase are quantum variables: damping and lifetimes of the phase, macroscopic quantum tunnelling, single-electron effects, parity and the Cooper-pair transistor.
take: the two energies E_J and E_C, and the resistance quantum
hard: the influence of the electrical environment. The book appeared before qubits: module 25 continues the story to the transmon.

### 8
Fluctuations: phase slips in thin wires, films and the Kosterlitz–Thouless transition, fluctuations above Tc, diamagnetism and conductivity.
take: the universal conductance of films and the jump of the stiffness
hard: averages over many modes. The XY simulation in module 26 makes them concrete.

### 9
The high-temperature superconductors as extreme type II, layered materials: Lawrence–Doniach model, anisotropy, pancakes, melting, vortex glass, resistance in a field, granular samples, and the symmetry of the gap.
take: why a short coherence length and layers change the practical properties so much
hard: the many phases of vortex matter. Some questions left open here have been answered since, above all the d-wave symmetry. See module 29.

### 10
Special topics: the Bogoliubov method with a varying gap, magnetic perturbations and gapless superconductivity, and time-dependent Ginzburg–Landau theory.
take: pair breaking as one common formula for many different disturbances
hard: Green's function results that are quoted, not derived. Module 21 computes the same effects numerically.

### 11
Superconductors out of equilibrium: energy and charge modes, enhancement by microwaves, interfaces and Andreev reflection (the BTK theory), phase-slip centres and heating.
take: energy imbalance changes the gap, charge imbalance gives a voltage
hard: two kinds of distribution functions. Module 22 treats them with simple rate equations.
