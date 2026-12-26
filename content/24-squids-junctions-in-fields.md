---
title: "Junctions in Magnetic Fields and SQUIDs"
part: Part VI · Josephson Physics and Devices
focus: ★★★ Core
time: 7 h
summary: Quantum interference you can hold in your hand. The phase along a junction in a field; the Fraunhofer pattern; what non-uniform junctions show; the Josephson penetration depth, long junctions and moving fluxons; the dc SQUID, its pattern, screening parameter and noise; the rf SQUID; flux-locked loops and applications; and arrays. Project - the dc SQUID with inductance, its voltage response and best working point.
tag: Magnetic flux shifts the phases of a junction, and the current shows interference fringes.
first: 1,2,4,5
---

Light through one slit gives a diffraction pattern, and through two slits interference fringes. Supercurrents do the same, with the magnetic flux in the role of the angle. The two-slit version is the SQUID, the most sensitive magnetometer there is. It measures the fields of the human brain.

:::start
plain: Two streams of runners leave the same point and meet again. If a hill makes one stream late, they arrive out of step and hinder each other. Magnetic flux is the hill for the two currents in a SQUID.
can: calculate the interference pattern of junctions and loops
can: explain how a SQUID turns flux into voltage
can: estimate the smallest field a SQUID can see
words: Fraunhofer pattern, SQUID, Josephson penetration depth, fluxon, screening parameter, flux-locked loop, flux noise, sine-Gordon equation
:::

## 24.1 One junction in a field

Let the field $B$ lie in the plane of the barrier. It fills the barrier and a depth $\lambda$ on each side: a magnetic thickness $d'=d+2\lambda$. Along the junction the phase difference grows as

$$\frac{\mathrm d\varphi}{\mathrm dx}=\frac{2\pi d'B}{\Phi_0}.$$

The current density $J_c\sin\varphi(x)$ thus goes up and down along the barrier. Integrating over the width $w$ and taking the best starting phase:

$$\boxed{\;I_c(\Phi)=I_c(0)\left|\frac{\sin(\pi\Phi/\Phi_0)}{\pi\Phi/\Phi_0}\right|\;}\qquad\Phi=Bwd'.$$

This is the **Fraunhofer pattern**. At one flux quantum in the barrier the current flows forward in one half and backward in the other, and the total vanishes. A clean pattern is the standard proof that a contact is a good Josephson junction and not a short.

:::widget squid
:::

:::exercise From current distribution to pattern
Write `pattern(jc, flux)` for an array `jc` of critical current density at equal steps across the width and an array of flux values (in $\Phi_0$), returning $I_c(\Phi)$ normalised to 1 for uniform `jc` at zero field: $I_c=\left|\int j_c(x)\,\ee^{2\pi i\Phi x}\,\mathrm dx\right|$, $0<x<1$.

```python starter
import numpy as np

def pattern(jc, flux):
    x = np.linspace(0, 1, len(jc))
    return np.array([abs(np.mean(jc * np.sin(2 * np.pi * f * x))) for f in flux])
```

```python solution
import numpy as np

def pattern(jc, flux):
    n = len(jc)
    x = (np.arange(n) + 0.5) / n
    return np.array([abs(np.mean(jc * np.exp(2j * np.pi * f * x))) for f in flux])
```

```python tests
import numpy as np
f = np.array([1e-9, 0.5, 1.0, 1.5])
check_close(pattern(np.ones(2000), f), [1, 2 / np.pi, 0, 2 / (3 * np.pi)], "uniform: Fraunhofer", tol=1e-5)
two = np.zeros(2000); two[:20] = two[-20:] = 1
p = pattern(two, np.array([0.0, 0.505]))
check(p[1] < 0.02 * p[0], "current only at the two edges: a SQUID pattern")
s = np.ones(2000); s[1000:] = -1
check(pattern(s, [0.0])[0] < 1e-9 and pattern(s, [1.0])[0] > 0.6, "half 0, half pi: a minimum at zero field")
```

**Line by line.**

- The maximum over the starting phase is the absolute value of a complex sum. That's why $\ee^{i\dots}$ is better than $\sin$.
- The pattern is the Fourier transform of $j_c(x)$. Currents along the edges, as in topological insulators, give an equal height of all lobes.
- The third test is a corner junction on a d-wave crystal: the dip at zero field was one of the proofs of the sign change (module 29).
:::

:::quiz single
At which flux through the barrier does a uniform junction first carry no supercurrent?
- [ ] $2\Phi_0$
- [ ] Never
- [ ] $\Phi_0/2$
- [x] $\Phi_0$
> With one quantum the phase runs through $2\pi$ along the barrier, and forward and backward currents cancel.
:::

## 24.2 Wide junctions and fluxons

The junction's own current makes a field, too. It matters if the junction is wider than the **Josephson penetration depth**

$$\lambda_J=\sqrt{\frac{\Phi_0}{2\pi\mu_0d'J_c}},$$

typically 1 to 100 µm, much more than $\lambda$. The phase then obeys the **sine-Gordon equation**

$$\frac{\partial^2\varphi}{\partial x^2}-\frac1{\bar c^2}\frac{\partial^2\varphi}{\partial t^2}=\frac{\sin\varphi}{\lambda_J^2}.$$

A wide junction behaves like a one-dimensional type II superconductor. Weak fields are screened, and above a threshold they enter as **Josephson vortices** or fluxons, exact solutions $\varphi=4\arctan\ee^{x/\lambda_J}$ with one flux quantum and no normal core. They move at up to the speed $\bar c$ of light in the barrier, a few per cent of $c$. Moving fluxons make steps in the current–voltage curve and can radiate microwaves.

## 24.3 Two junctions in a loop

For a loop with two equal junctions and negligible inductance the fluxoid rule gives $\varphi_1-\varphi_2=2\pi\Phi/\Phi_0$, and

$$I_c(\Phi)=2I_{c1}\left|\cos\frac{\pi\Phi}{\Phi_0}\right|.$$

The period is one flux quantum through the *loop*. With an area of 1 cm² that would be 20 pT, thousands of times less than the Earth's field. This is the **dc SQUID** (Superconducting QUantum Interference Device), first made by Jaklevic, Lambe, Silver and Mercereau in 1964.

:::quiz single
A SQUID loop has an area of 0.01 mm². What change of field moves the pattern by one period?
- [ ] 2 pT
- [x] About 0.2 µT
- [ ] 2 mT
- [ ] It depends on the critical current
> $\Phi_0/A=2.07\times10^{-15}/10^{-8}=2.07\times10^{-7}$ T. Pickup coils collect flux from a larger area and pass it on.
:::

## 24.4 The working SQUID

A real loop has an inductance $L$. The circulating current changes the flux, measured by the **screening parameter**

$$\beta_L=\frac{2LI_{c1}}{\Phi_0}.$$

For $\beta_L\ll1$ the modulation is complete, for $\beta_L\gg1$ it is only $\Delta I_c\approx\Phi_0/L$. The best value for low noise is about 1. With junctions shunted to $\beta_c\lesssim1$ and a bias current slightly above $2I_{c1}$, the voltage swings with the flux:

$$V(\Phi)\approx\frac{R}{2}\sqrt{I^2-I_c(\Phi)^2},\qquad V_\Phi=\left|\frac{\partial V}{\partial\Phi}\right|\approx\frac RL .$$

The noise comes mainly from the shunts. With optimal values the flux noise is about $S_\Phi^{1/2}\approx1$ to $5\ \mu\Phi_0/\sqrt{\rm Hz}$ at 4 K, and the energy sensitivity $S_\Phi/2L$ reaches a few to a few tens of $\hbar$. In field, about 1 fT/$\sqrt{\rm Hz}$ for a pickup coil of centimetre size.

A **flux-locked loop** feeds a current back so that the total flux stays constant. The feedback current is the signal, linear over many orders of magnitude.

An **rf SQUID** has only one junction and is read through a coupled resonator. The same ring with a large inductance and low capacitance is a flux qubit.

:::exercise From noise to field
Write `field_noise(phi_noise_uPhi0, pickup_area_m2, coupling)` returning the field noise in fT/√Hz, where `coupling` is the fraction of the flux in the pickup coil that reaches the SQUID.

```python starter
from sc import PHI0

def field_noise(phi_noise_uPhi0, pickup_area_m2, coupling):
    return phi_noise_uPhi0 * PHI0 / pickup_area_m2
```

```python solution
from sc import PHI0

def field_noise(phi_noise_uPhi0, pickup_area_m2, coupling):
    phi = phi_noise_uPhi0 * 1e-6 * PHI0
    return phi / (pickup_area_m2 * coupling) * 1e15
```

```python tests
check_close(field_noise(2.0, 3e-4, 0.01), 1.379, "2 cm pickup coil, 1 % coupling: about 1.4 fT", tol=2e-3)
check_close(field_noise(2.0, 6e-4, 0.01), 1.379 / 2, "twice the area, half the noise", tol=2e-3)
```

**Line by line.**

- The magnetic field of the brain at the scalp is 50 to 500 fT, that of the heart about 50 pT, of the Earth 50 µT.
- That is why SQUID systems use gradiometers (two coils wound in opposition) and shielded rooms.
:::

:::quiz single
Why does a very large SQUID loop work badly?
- [ ] It breaks the pairs
- [ ] The noise of the Earth
- [x] Its inductance lets the circulating current screen the flux, so the modulation becomes small
- [ ] It needs more helium
> For $\beta_L\gg1$ the modulation of $I_c$ is only about $\Phi_0/L$.
:::

## 24.5 Uses

- **Medicine**: magnetoencephalography with some 300 channels.
- **Laboratory**: magnetometers for tiny samples (module 31), scanning SQUID microscopes, even on the tip of a needle 50 nm wide.
- **Geology**: electromagnetic prospecting for ores.
- **Astronomy**: readout for arrays of transition-edge sensors in telescopes for the cosmic microwave background.
- **Metrology**: current comparators, noise thermometers, and searches for axions.
- **Digital logic**: single-flux-quantum circuits store a bit as one $\Phi_0$ in a loop and switch in picoseconds with $\sim I_c\Phi_0\approx10^{-19}$ J.

## 24.6 Arrays

A chain or lattice of junctions behaves like a superconductor whose parameters can be designed. In a stack of junctions, as in a cuprate crystal along $c$ or a layered superlattice, plasma waves travel at terahertz frequencies. Two-dimensional arrays were the first clean test of the Kosterlitz–Thouless transition (module 26). In granular superconductors, grains coupled by junctions, superconductivity sets in twice: first in the grains, then between them when $E_J$ exceeds the thermal and the charging energy.

:::quiz multi
Which statements about Josephson arrays and long junctions are correct?
- [x] A Josephson vortex has no normal core
- [x] $\lambda_J$ becomes shorter for a higher critical current density
- [ ] The sine-Gordon fluxon carries half a flux quantum
- [x] A granular superconductor may have a zero-resistance temperature below that of its grains
> A fluxon carries a full $\Phi_0$. Half quanta appear at special boundaries between 0 and π sections.
:::

## This module on one page

- One junction: $|\sin(\pi\Phi/\Phi_0)/(\pi\Phi/\Phi_0)|$. The pattern is the Fourier transform of the current distribution.
- Wide junctions: $\lambda_J$, sine-Gordon equation, fluxons.
- dc SQUID: $2I_c|\cos(\pi\Phi/\Phi_0)|$, best with $\beta_L\approx1$.
- Noise of about $10^{-6}\Phi_0/\sqrt{\rm Hz}$, femtotesla fields.
- Flux locking makes it linear.

| Common mistake | Better |
|---|---|
| Using the barrier thickness for the flux | Use $d+2\lambda$ |
| "A bigger loop is always better" | Larger $L$ means less modulation. Use a pickup coil |

## Challenge questions

**1.** Why does the SQUID pattern have an envelope?

:::answer
Each junction has its own area and Fraunhofer pattern. The total is the product of the fast $\cos$ from the loop and the slow $\frac{\sin x}x$ from the junctions, exactly like the double slit with slits of finite width.
:::

**2.** Show that a fluxon in a long junction has the energy $8E_J'\lambda_J$ with $E_J'=\Phi_0J_c/2\pi$ per area.

:::answer
Per width the energy is $\int E_J'\left[\frac{\lambda_J^2}2\varphi'^2+1-\cos\varphi\right]\mathrm dx$. For the static solution $\frac{\lambda_J^2}{2}\varphi'^2=1-\cos\varphi$, so the integral is $2\int E_J'(1-\cos\varphi)\,\mathrm dx=E_J'\lambda_J\int_0^{2\pi}2\sin\frac\varphi2\,\mathrm d\varphi=8E_J'\lambda_J$.
:::

## Plan your project: a dc SQUID with inductance

Compute $I_c(\Phi)$ for several $\beta_L$, then the voltage in time for overdamped junctions, and find the bias current and flux where the transfer $\partial V/\partial\Phi$ is largest.

**Plan before you code.** In reduced units: $\dot\varphi_1=\frac i2-j-\sin\varphi_1$, $\dot\varphi_2=\frac i2+j-\sin\varphi_2$, $j=\frac{1}{\pi\beta_L}\left(\varphi_1-\varphi_2-2\pi\phi_e\right)$, with $i$ in units of $I_{c1}$, voltage in $I_{c1}R$. Average $\frac12(\dot\varphi_1+\dot\varphi_2)$.

:::answer Full solution with line-by-line explanation
```python
import numpy as np

def voltage(i, phi, beta, steps=40000, dt=0.02):
    """Mean voltage (units Ic1 R) for arrays of bias current i and external flux phi."""
    i, phi = np.broadcast_arrays(np.asarray(i, float), np.asarray(phi, float))
    a, b = np.zeros(i.shape), np.zeros(i.shape)
    dt = min(dt, 0.2 * beta)
    def rhs(a, b):
        j = (a - b - 2 * np.pi * phi) / (np.pi * beta)
        return i / 2 - j - np.sin(a), i / 2 + j - np.sin(b)
    for k in range(steps):
        if k == steps // 2:
            start = a + b
        p, q = rhs(a, b)
        p2, q2 = rhs(a + dt * p, b + dt * q)          # Heun's method
        a, b = a + dt * (p + p2) / 2, b + dt * (q + q2) / 2
    return (a + b - start) / 2 / (steps // 2 * dt)

def critical(phi, beta):                              # largest bias with zero voltage, by bisection
    lo, hi = np.zeros_like(phi), np.full_like(phi, 2.2)
    for _ in range(11):
        mid = (lo + hi) / 2
        v = voltage(mid, phi, beta, steps=16000)
        lo, hi = np.where(v < 4e-3, mid, lo), np.where(v < 4e-3, hi, mid)
    return lo

phi = np.array([0.0, 0.25, 0.5])
print("beta_L   Ic(0)    Ic(1/4)   Ic(1/2)   modulation depth")
for beta in (0.1, 0.5, 1.0, 3.0):
    c = critical(phi, beta)
    print(f"{beta:5.1f}  {c[0]:7.3f}  {c[1]:8.3f}  {c[2]:8.3f}   {(c[0]-c[2])/c[0]:10.2f}")

f = np.linspace(0, 0.5, 26)
bias = np.arange(1.5, 2.7, 0.1)
V = voltage(bias[:, None], f[None, :], 1.0)
slope = np.diff(V, axis=1) / (f[1] - f[0])
k = np.unravel_index(np.argmax(slope), slope.shape)
print(f"beta_L = 1: steepest response {slope[k]:.2f} Ic1 R per Phi0 at bias {bias[k[0]]:.1f} Ic1 and flux {(f[k[1]]+f[k[1]+1])/2:.2f} Phi0")
print("voltage at this bias for flux 0, 1/4, 1/2:", np.round(np.interp([0, .25, .5], f, V[k[0]]), 3))
```

The program prints:

```text
beta_L   Ic(0)    Ic(1/4)   Ic(1/2)   modulation depth
  0.1    2.000     1.422     0.157         0.92
  0.5    2.000     1.526     0.671         0.66
  1.0    2.000     1.634     1.047         0.48
  3.0    2.000     1.809     1.552         0.22
beta_L = 1: steepest response 8.61 Ic1 R per Phi0 at bias 1.6 Ic1 and flux 0.27 Phi0
voltage at this bias for flux 0, 1/4, 1/2: [0.    0.    0.462]
```

**Line by line.**

- The two junctions are coupled through the circulating current `j`, which is stiff for small $\beta_L$. So the time step shrinks with `beta`.
- `broadcast_arrays` lets one call handle a whole table of currents and fluxes.
- For $\beta_L\to0$ the critical current at half a flux quantum goes to zero. For $\beta_L=1$ the modulation is about one half, and it shrinks further for larger inductance.
- Without noise the response is steepest right at the edge where the voltage sets in, here near a quarter flux quantum at a bias of 1.6. At that edge the ideal slope even diverges, so the printed value depends on the grid.
- In a real SQUID thermal noise rounds the edge. The best bias then moves up towards $2I_{c1}$, still near a quarter flux quantum, and the usable slope is about $R/L$, that is $2/\beta_L$ in these units.
:::

**Going further.** Add white noise currents $\sqrt{4\kB T/R}$ to both junctions and compute the flux noise $S_V/V_\Phi^2$ against $\beta_L$.

## The research frontier

SQUIDs with a diameter below 50 nm on the tip of a quartz needle image currents and heat in quantum materials at the scale of electrons. SQUID-based and other quantum-limited parametric amplifiers read out qubits and search for dark-matter axions near the limit set by quantum mechanics, or, with squeezing, beyond it.

**Read next.** Module 25: when the junction itself becomes a quantum object.

## Ten books, one chapter

:::merge
all: Flux shifts phases, and one or two junctions give diffraction and interference.
tinkham 6:24.1,24.2,24.3,24.4,24.6 | goes from the Fraunhofer pattern to extended junctions, SQUIDs and arrays.
mangin 11:24.3,24.4; 12:24.1,24.2 | has one chapter on SQUIDs and one on junctions in a field.
rose 11:24.3 | explains the interferometer clearly without calculus.
ketterson 16:24.6; 17:24.6; 18:24.6; 19:24.2,24.6 | treats arrays, granular materials and wave propagation in unusual depth.
annett 5:24.3 | uses the SQUID as an example of macroscopic coherence.
fossheim 5:24.1,24.3; 11:24.5 | links the theory to small-scale applications.
poole 13:24.1 | gives the patterns for several geometries.
differ: The screening parameter is defined as 2LI_c/Φ₀ or as 2πLI_c/Φ₀. The factor π matters when you copy an optimum.
:::

**Further reading on this topic**

:::books
clarke | Volume I, chapters on dc SQUIDs | Theory and practice of low noise
tinkham | Chapter 6 | The physics in a compact form
mangin | Chapters 11 and 12 | Worked out in detail
:::
