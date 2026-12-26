---
title: "Small Junctions and Superconducting Qubits"
part: Part VI · Josephson Physics and Devices
focus: ★★☆ Important
time: 8 h
summary: Superconductivity with countable electrons. Charging energy and Coulomb blockade; the parity effect; the competition of phase and number; the Cooper-pair box and its levels; the transmon; coupling to a resonator; the main error sources; macroscopic quantum tunnelling; phase slips in thin wires; and superconductor–insulator transitions. Project - the spectrum and coherence budget of a transmon.
tag: Make a junction small enough and its phase and charge obey quantum mechanics: an artificial atom.
first: 1,3,4
---

In a large junction the phase is a classical variable, like the position of a ball. Shrink the junction until its capacitance is a femtofarad, and cool it to 20 mK. Now adding one pair costs a noticeable energy, and phase and charge become quantum variables that can't both be sharp. The circuit has discrete levels, like an atom. Circuits of this kind are the leading platform for quantum computers.

:::start
plain: A large lake doesn't notice one more drop. A teaspoon does. On a tiny superconducting island one extra electron pair changes the energy so much that you can count pairs one by one.
can: decide when charging matters
can: compute the levels of a transmon
can: name what limits its lifetime
words: charging energy, Coulomb blockade, Cooper-pair box, transmon, anharmonicity, parity effect, macroscopic quantum tunnelling, quantum phase slip
:::

## 25.1 The charging energy

Putting one electron on an island with capacitance $C$ costs $E_C=\frac{e^2}{2C}$. For it to matter:

$$E_C\gg\kB T\qquad\text{and}\qquad R\gg R_Q=\frac{h}{4e^2}=6.45\ \mathrm{k\Omega}.$$

1 fF gives $E_C/\kB=0.93$ K. The second condition says that the charge must stay long enough on the island. The electrons then pass one at a time (**Coulomb blockade**), and a gate voltage opens and closes the flow: a single-electron transistor, the most sensitive electrometer.

:::quiz single
Why must a single-electron device be tiny and cold?
- [ ] Because electrons are small
- [ ] To avoid the Meissner effect
- [ ] To increase its capacitance
- [x] Because $e^2/2C$ must be much larger than $\kB T$
> A femtofarad gives about 1 K. Larger devices need even lower temperatures.
:::

## 25.2 Odd or even

In a superconducting island, all electrons can be paired only if their number is even. An odd one costs an extra $\Delta$. So the ground state prefers even numbers, and the current through the island is periodic in the gate charge with $2e$ instead of $e$. M. Tuominen and others in Tinkham's group saw this **parity effect** in 1992: a single unpaired electron among a billion decides. It disappears above about 0.3 K, when thermal excitations blur the count.

## 25.3 Phase against number

Let $n$ be the number of pairs that have crossed the junction and $\varphi$ the phase. They're conjugate, $[\varphi,n]=i$. With a gate charge $n_g$ (in pairs) the Hamiltonian is

$$\boxed{\;H=4E_C(n-n_g)^2-E_J\cos\varphi\;}$$

- $E_J\gg E_C$: the phase is sharp. Josephson physics of module 23.
- $E_J\ll E_C$: the number is sharp. Coulomb blockade of pairs.

In the number basis $\cos\varphi=\frac12\sum_n\left(\ket{n}\bra{n+1}+\ket{n+1}\bra n\right)$: the junction moves one pair. A tridiagonal matrix gives all levels.

:::widget transmon
:::

:::exercise Levels of the circuit
Write `levels(EJ, EC, ng, k, cut=15)` returning the lowest `k` energies, with pair numbers from `-cut` to `cut`.

```python starter
import numpy as np

def levels(EJ, EC, ng, k, cut=15):
    n = np.arange(-cut, cut + 1)
    return np.sort(4 * EC * (n - ng) ** 2)[:k]
```

```python solution
import numpy as np

def levels(EJ, EC, ng, k, cut=15):
    n = np.arange(-cut, cut + 1)
    H = np.diag(4 * EC * (n - ng) ** 2) - EJ / 2 * (np.eye(2 * cut + 1, k=1) + np.eye(2 * cut + 1, k=-1))
    return np.linalg.eigvalsh(H)[:k]
```

```python tests
import numpy as np
e = levels(0.1, 1, 0.5, 2)
check_close(e[1] - e[0], 0.1, "charge qubit at the sweet spot: splitting EJ", tol=1e-3)
e = levels(50, 1, 0, 3); w = np.diff(e)
check_close(w[0], np.sqrt(8 * 50) - 1, "transmon: sqrt(8 EJ EC) - EC", tol=0.1)
check(-1.3 < w[1] - w[0] < -1.0, "anharmonicity close to -EC")
d = lambda r: abs(np.diff(levels(r, 1, 0.5, 2))[0] - np.diff(levels(r, 1, 0, 2))[0])
check(d(50) < 1e-4 * d(1), "charge dispersion dies out")
```

**Line by line.**

- The diagonal is the charging energy, and the neighbours are coupled by $-E_J/2$.
- `cut` must be larger than the spread of $n$, about $(E_J/8E_C)^{1/4}$.
:::

## 25.4 The transmon

The first superconducting qubit (Nakamura, Pashkin and Tsai, 1999) worked at $E_J\lesssim E_C$, and charge noise killed its coherence in nanoseconds. In 2007 J. Koch and others proposed $E_J/E_C\approx50$ to 100, by adding a large capacitor. Two things happen:

- The dependence on $n_g$ falls **exponentially**, as $\ee^{-\sqrt{8E_J/E_C}}$.
- The **anharmonicity** falls only as a power: $E_{12}-E_{01}\approx-E_C$, about $-200$ MHz. So one can still address the first transition alone.

The frequency is $hf_{01}\approx\sqrt{8E_JE_C}-E_C$, around 5 GHz. Replacing the junction with a SQUID loop makes $E_J$ tunable by flux. A **microwave resonator** next to the qubit reads its state through a small shift of the resonance (circuit quantum electrodynamics).

:::quiz multi
Why is a transmon operated at $E_J/E_C\approx50$ and not at 1 or 10 000?
- [x] At 1, charge noise shifts the frequency
- [x] At 10 000 the levels are nearly equally spaced, and pulses would excite higher ones
- [ ] At 50 the temperature doesn't matter
- [x] The two effects depend differently on the ratio, exponential against algebraic
> The temperature must still be far below $hf/\kB\approx0.24$ K, so 10 to 20 mK is used.
:::

What limits the lifetime? Energy relaxation ($T_1$) mostly by two-level defects in oxide layers at surfaces and interfaces, by quasiparticles, and by coupling to the lines. Dephasing by flux noise, photons in the resonator, and defects. From nanoseconds in 1999, the values have gone up to several hundred microseconds in good devices, with reports above a millisecond, through better materials (tantalum on sapphire or silicon) and designs.

## 25.5 Tunnelling of the phase

A junction biased just below $I_c$ sits in a shallow well. At high temperature it leaves by thermal hopping, rate $\frac{\omega_p}{2\pi}\ee^{-\Delta U/\kB T}$. Below $T^*\approx\hbar\omega_p/2\pi\kB$ the rate stops falling: the phase, a property of billions of electrons, **tunnels**. Friction reduces the rate (Caldeira and Leggett). This was measured by Devoret, Martinis and Clarke in 1985, together with the discrete levels in the well. It was the step from superconducting electronics to qubits.

:::exercise Crossover temperature
Write `crossover(Ic, C, s)` in kelvin for a junction with critical current `Ic`, capacitance `C` and bias $s=I/I_c$. The well frequency is $\omega_p(1-s^2)^{1/4}$ with $\omega_p=\sqrt{2\pi I_c/\Phi_0C}$.

```python starter
import numpy as np
from sc import PHI0, HBAR, KB

def crossover(Ic, C, s):
    return HBAR * np.sqrt(2 * np.pi * Ic / (PHI0 * C)) / KB
```

```python solution
import numpy as np
from sc import PHI0, HBAR, KB

def crossover(Ic, C, s):
    w = np.sqrt(2 * np.pi * Ic / (PHI0 * C)) * (1 - s**2) ** 0.25
    return HBAR * w / (2 * np.pi * KB)
```

```python tests
check_close(crossover(10e-6, 6e-12, 0.99) * 1e3, 32.4, "the 1985 type of junction: about 30 mK", tol=0.5)
check_close(crossover(10e-6, 1.5e-12, 0.0) / crossover(10e-6, 6e-12, 0.0), 2, "a quarter of the capacitance doubles it")
```

**Line by line.**

- A larger tilt makes the well softer and lowers the frequency.
- 30 mK can be reached with a dilution refrigerator, but the wires must be filtered so well that the junction really is that cold.
:::

## 25.6 Thin wires and films

A wire thinner than $\xi$ is a one-dimensional superconductor. Near $\Tc$ thermally activated **phase slips** give it resistance (Langer, Ambegaokar, McCumber, Halperin): the barrier is $\Delta F=\frac{8\sqrt2}3\frac{\Bc^2}{2\mu_0}A\xi$, the condensation energy of a piece one coherence length long. Far below $\Tc$ very thin wires show leftover resistance ascribed to **quantum phase slips**. Coherent phase slips are the exact dual of the Josephson effect, with charge and flux exchanged, and dual Shapiro steps, steps in the *current*, have been observed.

In films, more disorder or less thickness turns the superconductor into an insulator. The change often happens near a sheet resistance of $R_Q=h/4e^2$. Phase and charge compete here on the scale of a whole film.

## This module on one page

- Charging matters if $e^2/2C\gg\kB T$ and $R\gg6.45$ kΩ.
- $H=4E_C(n-n_g)^2-E_J\cos\varphi$.
- Transmon: $hf\approx\sqrt{8E_JE_C}-E_C$, anharmonicity $\approx-E_C$, charge noise suppressed exponentially.
- The phase itself can tunnel.
- Thin wires lose superconductivity through phase slips.

| Common mistake | Better |
|---|---|
| Mixing $e^2/2C$ and $(2e)^2/2C$ | Say which $E_C$ you use. Here, single electron |
| "A qubit is a two-level system" | It has many levels, two of them used |

## Challenge questions

**1.** Why does the charge dispersion fall exponentially?

:::answer
In the phase picture the ring $\varphi=0$ to $2\pi$ has one deep well. The gate charge acts like a magnetic flux through the ring of $\varphi$, an Aharonov–Bohm phase $\ee^{2\pi in_g}$. It matters only if the wave function goes all around, which needs tunnelling through the barrier of height $2E_J$. The tunnelling amplitude is exponentially small in $\sqrt{E_J/E_C}$.
:::

**2.** A resistor $R<R_Q$ shunts a junction. What does it do to the phase?

:::answer
Theory (Schmid, Bulgadaev) predicts that a dissipative environment with $R<h/4e^2$ localises the phase, so the junction superconducts, while for $R>R_Q$ charge localises and it insulates at $T=0$. The experiments are delicate, and the existence of the insulating phase was questioned and debated again after 2020.
:::

## Plan your project: spectrum and coherence budget of a transmon

Design a qubit at 5 GHz. Find $E_J$ and $E_C$ for $E_J/E_C=20,50,100$, then anharmonicity, charge dispersion and the dephasing it causes, the relaxation time from a dielectric loss tangent, and the shortest pulse that avoids the third level.

**Plan before you code.** Solve for $E_C$ numerically so that $f_{01}=5$ GHz. $T_1=\frac{1}{2\pi f\tan\delta}$. Dephasing from charge jumps: $T_\phi\sim\frac{1}{\pi\,|\epsilon_1|}$ with the peak-to-peak dispersion $\epsilon_1$. Pulse length $\gtrsim\frac{1}{|\alpha|}$.

:::answer Full solution with line-by-line explanation
```python
import numpy as np
from sc import H, E, PHI0

def levels(EJ, EC, ng, k=4, cut=25):
    n = np.arange(-cut, cut + 1)
    M = np.diag(4 * EC * (n - ng) ** 2.0) - EJ / 2 * (np.eye(2*cut+1, k=1) + np.eye(2*cut+1, k=-1))
    return np.linalg.eigvalsh(M)[:k]

target, tan_delta = 5.0, 5e-7                        # GHz, average loss tangent of the capacitor
print("EJ/EC   EC (MHz)  EJ (GHz)  Ic (nA)  C (fF)  anharm. (MHz)  dispersion     T1 (us)  T_phi charge   pulse (ns)")
for r in (5, 20, 50, 100):
    f1 = np.diff(levels(r, 1.0, 0.25))[0]            # with EC = 1 everything scales
    EC = target / f1                                 # GHz
    EJ = r * EC
    a, b = levels(EJ, EC, 0.0), levels(EJ, EC, 0.5)
    eps = abs((a[1] - a[0]) - (b[1] - b[0]))         # GHz, change of the frequency with gate charge
    m = levels(EJ, EC, 0.25)
    alpha = (m[2] - m[1]) - (m[1] - m[0])
    Ic = 2 * np.pi * EJ * 1e9 * H / PHI0
    C = E**2 / (2 * EC * 1e9 * H)
    T1 = 1 / (2 * np.pi * target * 1e9 * tan_delta)
    Tphi = 1 / (np.pi * eps * 1e9)
    eps_txt = f"{eps*1e6:9.3g} kHz"
    print(f"{r:5d}   {EC*1e3:7.0f}  {EJ:8.2f}  {Ic*1e9:7.1f}  {C*1e15:6.0f}  {alpha*1e3:12.0f}  {eps_txt}   {T1*1e6:7.0f}  {Tphi*1e6:9.3g} us   {1/abs(alpha):8.1f}")
f = lambda EJ: np.diff(levels(EJ, 0.25, 0.25))[0]
print("sensitivity: 1 % change of Ic shifts the frequency by", round((f(12.625) - f(12.375)) / 2 / 0.01 * 0.01 * 1e3, 1), "MHz at EJ/EC = 50")
```

The program prints:

```text
EJ/EC   EC (MHz)  EJ (GHz)  Ic (nA)  C (fF)  anharm. (MHz)  dispersion     T1 (us)  T_phi charge   pulse (ns)
    5       999      5.00     10.1      19          -997   1.07e+06 kHz        64   0.000297 us        1.0
   20       433      8.66     17.4      45          -567   7.54e+03 kHz        64     0.0422 us        1.8
   50       264     13.20     26.6      73          -303       10.5 kHz        64       30.4 us        3.3
  100       184     18.35     36.9     106          -201    0.00461 kHz        64   6.91e+04 us        5.0
sensitivity: 1 % change of Ic shifts the frequency by 25.1 MHz at EJ/EC = 50
```

**Line by line.**

- All levels scale with $E_C$ at fixed ratio, so one division fixes the frequency at 5 GHz.
- For $E_J/E_C=5$ the frequency moves by up to a gigahertz with the gate charge: useless. At 50 the dispersion is about 10 kHz, and at 100 only a few hertz.
- The price is a smaller anharmonicity and a longer minimum pulse. Around 50 both are acceptable, which is where most devices sit.
- $T_1$ from the loss tangent is the same for all designs at a fixed frequency. It improves only with materials and geometry.
- The last line shows why junctions must be made very evenly: 1 % spread in $I_c$ already shifts the frequency by tens of megahertz. Laser annealing is used to correct single junctions.
:::

**Going further.** Add a second transmon with coupling $g$ and find the shift of the $\ket{11}$ state that makes a controlled-Z gate.

## The research frontier

Error-corrected memories made of more than 100 transmons have passed the point where adding qubits lowers the error (2024, 2025). Fluxonium and other protected circuits reach longer lifetimes with more complex junction arrays. The materials side, which oxide, which interface, which defect, is a wide field for solid-state physicists.

**Read next.** Module 26: superconductors in two dimensions, and fluctuations.

## Ten books, one chapter

:::merge
all: Below a certain size the charge of single pairs matters, and phase and number obey an uncertainty relation.
tinkham 7:25.1,25.2,25.3,25.5; 8:25.6 | is the classic text on small junctions, written while the field was being created, with phase slips in the next chapter.
annett 5:25.3 | gives the uncertainty relation and a short look at qubits.
ketterson 18:25.6 | discusses granular systems with charging.
fossheim 11:25.1 | mentions small-junction devices.
differ: The books are older than the transmon. For qubits use the review by Krantz and others below. The Hamiltonian is the one in Tinkham's Chapter 7.
:::

**Further reading on this topic**

:::books
tinkham | Chapter 7 | Charging, parity and quantum phase
krantz | Sections II to IV | Superconducting qubits from design to gates
:::
