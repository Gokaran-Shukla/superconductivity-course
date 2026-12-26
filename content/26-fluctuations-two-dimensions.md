---
title: "Fluctuations and Two Dimensions"
part: Part VII · Materials and Unconventional Superconductors
focus: ★★☆ Important
time: 7 h
summary: Beyond the average order parameter. Pairs that appear above the critical temperature; fluctuation conductivity (Aslamazov–Larkin) and diamagnetism; the Ginzburg criterion; why films are different; vortex pairs and the Berezinskii–Kosterlitz–Thouless transition; the universal jump and the power-law current–voltage curve; thermal phase slips; and superconductivity as a transition of vortex loops. Project - a Monte Carlo simulation of the XY model with its helicity modulus.
tag: Heat makes the order parameter flicker, and in thin films vortices decide where superconductivity ends.
first: 1,2,4
---

Ginzburg–Landau theory in its simple form looks for the *best* order parameter. At finite temperature the others occur too, with a probability $\ee^{-F/\kB T}$. In a clean piece of lead the effect is invisible. In thin films, in one-dimensional wires and in the cuprates it changes what we see and even the nature of the transition.

:::start
plain: Before a crowd starts to clap in rhythm, small groups fall into step for a moment and lose it again. Above the critical temperature small regions of a metal do the same with pairing. The closer to the transition, the larger the groups and the longer they last.
can: calculate the extra conductivity above the transition
can: say when mean-field theory fails
can: explain the Kosterlitz–Thouless transition
words: fluctuation conductivity, Ginzburg criterion, Ginzburg number, Berezinskii–Kosterlitz–Thouless transition, vortex pair, superfluid stiffness, helicity modulus, XY model
:::

## 26.1 Pairs above the transition

Above $\Tc$ the average $\psi$ is zero, but $\langle|\psi|^2\rangle$ isn't. Expand $\psi$ in waves. Each has the energy $\left(\alpha+\frac{\hbar^2k^2}{2m^*}\right)|\psi_k|^2$, and equipartition gives

$$\langle|\psi_k|^2\rangle=\frac{\kB T}{\alpha\,(1+\xi^2k^2)} .$$

So droplets of size $\xi(T)$ appear and live for the time $\tau_{GL}=\frac{\pi\hbar}{8\kB(T-\Tc)}$. With $\epsilon=(T-\Tc)/\Tc=0.01$ and $\Tc=10$ K this is 30 ps.

They carry current. L. Aslamazov and A. Larkin found in 1968

$$\sigma'_{2D}=\frac{e^2}{16\hbar d}\,\frac1\epsilon,\qquad\sigma'_{3D}=\frac{e^2}{32\hbar\,\xi(0)}\,\frac1{\sqrt\epsilon}.$$

For a film the extra conductance per square is a **universal number**, $\frac{e^2}{16\hbar}=1.52\times10^{-5}\ \Omega^{-1}$ over $\epsilon$. R. Glover had measured just that a year earlier. A further contribution (Maki–Thompson) adds to it in clean samples, and still others appear in layered systems.

:::widget fluct
:::

:::exercise Where is the transition of a film?
The resistance per square is $R=\left[\frac1{R_n}+\frac{e^2}{16\hbar}\frac1\epsilon\right]^{-1}$. Write `tc_fit(T, R, Rn)` that returns $\Tc$ by a straight-line fit: $\left(\frac1R-\frac1{R_n}\right)^{-1}$ is linear in $T$ and zero at $\Tc$.

```python starter
import numpy as np

def tc_fit(T, R, Rn):
    return T[np.argmin(abs(R - Rn / 2))]
```

```python solution
import numpy as np

def tc_fit(T, R, Rn):
    y = 1 / (1 / np.asarray(R) - 1 / Rn)
    s, c = np.polyfit(T, y, 1)
    return -c / s
```

```python tests
import numpy as np
from sc import E, HBAR
g = E**2 / (16 * HBAR)
T = np.linspace(8.05, 8.6, 30); Rn = 900.0
R = 1 / (1 / Rn + g / ((T - 8.0) / 8.0))
check_close(tc_fit(T, R, Rn), 8.0, "finds the mean-field Tc", tol=1e-9)
mid = T[np.argmin(abs(R - Rn / 2))]
check(mid > 8.05, "the 50 per cent point lies above it")
```

**Line by line.**

- Plotting the inverse extra conductance against $T$ gives a straight line whose slope is universal: a built-in test that the fit makes sense.
- The value found is the mean-field $\Tc$. The true zero of the resistance lies lower (26.4).
:::

Fluctuations also produce **diamagnetism** above $\Tc$ and suppress the density of states near the Fermi level.

## 26.2 When does mean-field theory fail?

Compare the thermal energy with the condensation energy in one coherence volume. Fluctuations dominate if $|\epsilon|<Gi$, with the Ginzburg number of module 15. For a clean elemental metal in 3D, $Gi\approx(\kB\Tc/E_F)^4\approx10^{-12}$ or less. No experiment gets that close, so Ginzburg–Landau theory is practically exact. In a dirty film $Gi\approx\frac{e^2R_\square}{16\hbar}\sim10^{-3}$ to $10^{-1}$, in cuprates $10^{-2}$ and more. There the critical region is broad, and the exponents are those of the superfluid transition in helium (3D XY universality), for example $\xi\propto|\epsilon|^{-0.67}$ instead of $|\epsilon|^{-1/2}$.

:::quiz single
Why is mean-field theory so good for aluminium and so bad for a magnet such as iron near its Curie point?
- [ ] Aluminium is colder
- [x] The coherence volume in aluminium contains a huge number of electrons, so fluctuations average out
- [ ] Iron has no order parameter
- [ ] Aluminium is a type I superconductor
> With $\xi_0=1.6\ \mu$m, $\xi_0^3$ contains some $10^{11}$ to $10^{12}$ electrons, among them about a million pairs' centres. In iron the correlation starts from the atomic distance.
:::

:::quiz single
Fluctuations are strongest in superconductors with
- [ ] large samples
- [ ] long $\xi$ and low $\Tc$
- [x] short $\xi$, high $\Tc$ and low dimension
- [ ] many impurities only
> A small coherence volume holds little condensation energy, which heat can easily disturb.
:::

## 26.3 Phase stiffness

Far enough below the mean-field $\Tc$ the *size* of $\psi$ is fixed and only the **phase** fluctuates. In a film the energy is

$$F=\frac{J_s}{2}\int(\nabla\theta)^2\,\mathrm d^2r,\qquad J_s=\frac{\hbar^2n_s^{2D}}{4m}=\frac{\Phi_0^2}{4\pi^2\mu_0\Lambda_{2}},\quad\Lambda_2=\frac{\lambda^2}d .$$

$J_s$, an energy, is the **superfluid stiffness**. It's the same number as the superfluid density of module 3 in other units.

## 26.4 The Kosterlitz–Thouless transition

In two dimensions there is no true long-range order of a phase (Mermin and Wagner). There is still a transition. V. Berezinskii, and J. Kosterlitz and D. Thouless, found around 1972 that it is driven by **vortices**. A single vortex in a film of size $R$ costs $E=\pi J_s\ln\frac R\xi$, and it can sit in $(R/\xi)^2$ places, so its free energy is

$$F=E-TS=(\pi J_s-2\kB T)\ln\frac R\xi .$$

- At low temperature it's positive. No free vortices, only **bound pairs** of a vortex and an antivortex. Zero resistance.
- Above $\kB T_{BKT}=\frac\pi2J_s$ free vortices appear, and the film has resistance, although pairs of electrons still exist.

At the transition the stiffness jumps from a **universal** value to zero:

$$\boxed{\;J_s(T_{BKT})=\frac2\pi\,\kB T_{BKT}\;}$$

The logarithm needs vortices that interact over long distances. In a superconductor it holds up to the Pearl length $\Lambda=2\lambda^2/d$, which is millimetres in very thin films.

:::exercise Kosterlitz–Thouless temperature of a film
Write `t_bkt(lam0, d, Tc)` for a film with penetration depth `lam0` at $T=0$ (m), thickness `d` (m) and mean-field `Tc`. Use the two-fluid law $\lambda^{-2}(T)=\lambda_0^{-2}(1-t^4)$ and solve $\kB T=\frac\pi2J_s(T)$ with $J_s=\frac{\Phi_0^2d}{4\pi^2\mu_0\lambda^2}$ by bisection.

```python starter
import numpy as np
from sc import PHI0, MU0, KB

def t_bkt(lam0, d, Tc):
    return np.pi / 2 * PHI0**2 * d / (4 * np.pi**2 * MU0 * lam0**2) / KB
```

```python solution
import numpy as np
from sc import PHI0, MU0, KB

def t_bkt(lam0, d, Tc):
    J0 = PHI0**2 * d / (4 * np.pi**2 * MU0 * lam0**2)
    lo, hi = 0.0, Tc
    for _ in range(80):
        T = (lo + hi) / 2
        if np.pi / 2 * J0 * (1 - (T / Tc) ** 4) > KB * T:
            lo = T
        else:
            hi = T
    return lo
```

```python tests
import numpy as np
from sc import PHI0, MU0, KB
T = t_bkt(500e-9, 5e-9, 10.0)
check(9.8 < T < 10, "a good film: just below Tc")
T = t_bkt(2000e-9, 1e-9, 8.0); J = PHI0**2 * 1e-9 / (4 * np.pi**2 * MU0 * (2000e-9)**2) * (1 - (T/8)**4)
check_close(KB * T / J, np.pi / 2, "the universal ratio", tol=1e-9)
check(T < 6.5, "a dilute film: far below the pairing temperature")
```

**Line by line.**

- Both sides depend on $T$: the stiffness falls while the thermal energy rises, and they cross once.
- The starter ignores the temperature dependence, which is only right if $T_{BKT}\ll\Tc$.
- In a film with small stiffness, pairing and superconductivity happen at very different temperatures. This is discussed for underdoped cuprates too.
:::

:::quiz single
What happens at the Kosterlitz–Thouless temperature?
- [x] Vortex–antivortex pairs come apart
- [ ] The gap closes
- [ ] All pairs break
- [ ] The film melts
> Electron pairs survive. Free vortices destroy the stiffness and produce resistance.
:::

## 26.5 Signs of the transition

- **Current–voltage curve.** A current pulls pairs apart. Below the transition $V\propto I^{a}$ with $a=1+\pi J_s/\kB T$. At $T_{BKT}$ the exponent jumps from 3 to 1. Finding $V\propto I^3$ is a common, though not by itself sufficient, test.
- **Resistance** above it: $R\propto\exp\left[-\frac{b}{\sqrt{T/T_{BKT}-1}}\right]$.
- **Stiffness jump** in the kinetic inductance. First seen in helium films by Bishop and Reppy in 1978.

Kosterlitz and Thouless shared the 2016 Nobel Prize with Haldane.

:::quiz multi
Which statements hold for a very thin film slightly above $T_{BKT}$ but below the mean-field $\Tc$?
- [x] Electron pairs exist
- [x] The resistance is finite because of free vortices
- [x] There is no applied field needed for vortices to be present
- [ ] The Meissner effect is complete
> Vortices and antivortices are created thermally in equal number. Screening is weak and disturbed by the free vortices.
:::

## 26.6 The bulk transition as a loss of loops

In three dimensions the corresponding objects are **vortex loops**. Near $\Tc$ of a strongly type II superconductor loops of all sizes appear, and at $\Tc$ they reach across the sample. One can rewrite the theory with the vortices as the basic particles. In this **dual** description the superconductor is the disordered state of the vortices and the normal metal their condensate. The view helps for $\kappa$ near the border: strongly type I transitions in zero field are weakly first order because of the fluctuating field (Halperin, Lubensky, Ma), and strongly type II ones are continuous.

## This module on one page

- Droplets of size $\xi(T)$ live $\pi\hbar/8\kB(T-\Tc)$.
- 2D: $\sigma'=\frac{e^2}{16\hbar d}\frac1\epsilon$, a universal conductance.
- Mean-field theory fails within $|\epsilon|<Gi$.
- BKT: vortex pairs unbind at $\kB T=\frac\pi2J_s$, with a jump of the stiffness.
- $V\propto I^3$ at the transition.

| Common mistake | Better |
|---|---|
| Taking the midpoint of a film's transition as $\Tc$ | Fit the fluctuation conductivity |
| "$V\propto I^3$ proves BKT" | Heating and inhomogeneity can do it too: check resistance and stiffness as well |

## Challenge questions

**1.** Why is the fluctuation conductance in 2D independent of the material?

:::answer
Drude for droplets: $\sigma'\approx\frac{(2e)^2n\tau}{m^*}$ with $n\sim\frac{\kB T}{\alpha\xi^2}$ per area, $\tau\sim\frac{\hbar}{\kB(T-\Tc)}$ and $\frac{\hbar^2}{m^*\xi^2}\sim\alpha$. The mass, $\xi$ and $\alpha$ all cancel, leaving $\frac{e^2}{\hbar}\frac{\Tc}{T-\Tc}$ times a number.
:::

**2.** Does a magnetic field destroy the BKT transition?

:::answer
Strictly yes. A field puts in unpaired vortices, which make resistance if they can move. In practice weak fields must be shielded in such experiments, since a few microtesla already matter in a large film.
:::

## Plan your project: simulate the transition

The XY model puts a phase on each site of a square lattice with energy $-J\sum\cos(\theta_i-\theta_j)$. Simulate it, measure the energy and the **helicity modulus** (the stiffness $J_s$), find where $J_s=\frac2\pi T$, and count vortices.

**Plan before you code.** Metropolis updates on a checkerboard can be done with array operations. Helicity modulus: $\Upsilon=\frac{1}{L^2}\left[\left\langle\sum_x\cos\right\rangle-\frac JT\left\langle\left(\sum_x\sin\right)^2\right\rangle\right]$. Literature: $T_{BKT}=0.893J$ for the infinite lattice.

:::answer Full solution with line-by-line explanation
```python
import numpy as np
rng = np.random.default_rng(5)

def simulate(T, L=16, warm=1500, sweeps=6000, th=None):
    th = np.zeros((L, L)) if th is None else th
    par = np.indices((L, L)).sum(0) % 2 == 0
    acc, n = np.zeros(4), 0
    width = min(np.pi, 1.2 * np.sqrt(T) + 0.3)
    for s in range(warm + sweeps):
        for color in (par, ~par):                              # neighbours have the other colour
            new = th + rng.uniform(-width, width, (L, L))
            dE = np.zeros((L, L))
            for ax in (0, 1):
                for d in (1, -1):
                    nb = np.roll(th, d, ax)
                    dE += np.cos(th - nb) - np.cos(new - nb)
            ok = color & (rng.random((L, L)) < np.exp(np.minimum(-dE / T, 0)))
            th = np.where(ok, new, th)
        if s >= warm:
            dx = th - np.roll(th, -1, 0); dy = th - np.roll(th, -1, 1)
            wrap = lambda a: (a + np.pi) % (2 * np.pi) - np.pi
            a, b = wrap(-dx), wrap(-dy)                         # phase steps along x and y
            curl = a + np.roll(b, -1, 0) - np.roll(a, -1, 1) - b
            acc += [-(np.cos(dx) + np.cos(dy)).sum(), np.cos(dx).sum(), np.sin(dx).sum() ** 2,
                    np.sum(abs(np.round(curl / (2 * np.pi))))]
            n += 1
    e, c, s2, v = acc / n
    return e / L**2, (c - s2 / T) / L**2, v / L**2, th

print("  T/J    energy   stiffness   (2/pi) T   vortices per site")
Ts = [0.4, 0.6, 0.8, 0.9, 1.0, 1.1, 1.3]
Y, th = [], None
for T in Ts:
    e, y, v, th = simulate(T, th=th)
    Y.append(y)
    print(f"{T:5.2f}  {e:8.4f}   {y:8.4f}   {2*T/np.pi:8.4f}   {v:12.5f}")
g = np.array(Y) - 2 * np.array(Ts) / np.pi
i = np.argmax(g < 0)
print(f"crossing at T = {Ts[i-1] + (Ts[i]-Ts[i-1])*g[i-1]/(g[i-1]-g[i]):.3f} J on a 16 x 16 lattice (infinite lattice: 0.893)")
```

The program prints:

```text
  T/J    energy   stiffness   (2/pi) T   vortices per site
 0.40   -1.7892     0.8899     0.2546        0.00000
 0.60   -1.6711     0.8217     0.3820        0.00015
 0.80   -1.5322     0.7302     0.5093        0.00263
 0.90   -1.4385     0.6339     0.5730        0.00940
 1.00   -1.3418     0.5101     0.6366        0.01952
 1.10   -1.2112     0.2739     0.7003        0.04045
 1.30   -0.9430     0.0214     0.8276        0.09740
crossing at T = 0.933 J on a 16 x 16 lattice (infinite lattice: 0.893)
```

**Line by line.**

- Sites of one colour interact only with the other colour, so half the lattice is updated in one step without error.
- `dE` is in units of $J$. `width` makes the trial steps smaller at low temperature.
- The helicity modulus measures the free-energy cost of a small twist. The first term is the average bond, the second the relaxation by thermal currents.
- `curl` adds the phase steps around each plaquette. $\pm2\pi$ means a vortex or an antivortex.
- The vortex density rises steeply near the transition, while the energy shows nothing dramatic: BKT is a very quiet transition in the specific heat.
- On a small lattice the crossing lies above the true value. The correction falls only with $1/(\ln L)^2$, so one extrapolates from several sizes.
:::

**Going further.** Run $L=8,16,32,64$ and extrapolate with the logarithmic law.

## The research frontier

Twisted graphene, gated MoS₂, monolayer FeSe and oxide interfaces are superconductors only one or a few atoms thick, and the BKT analysis is part of every such paper. In low-density systems the stiffness, not the pairing, sets $\Tc$, and an upper bound of $\Tc\le E_F/8\kB$ for simple 2D bands follows from the universal jump.

**Read next.** Module 27: superfluids, and the road from Cooper pairs to molecules.

## Ten books, one chapter

:::merge
all: Fluctuations are tiny in bulk metals and decisive in low dimensions, where vortices destroy the order.
tinkham 8:26.1,26.2,26.3,26.4 | treats fluctuations in wires, films and bulk with physical arguments.
fossheim 9:26.3,26.4,26.5; 10:26.6 | has unique chapters on vortex unbinding and on the dual description, by an expert in both.
ketterson 22:26.1,26.2; 18:26.4 | derives the fluctuation effects compactly.
annett 4:26.2 | explains the Ginzburg criterion.
combescot 6:26.2 | discusses the validity of the theory.
poole 3:26.1 | mentions the effect on transport.
differ: "Tc" of a film may mean the mean-field value, the BKT temperature or the zero of the resistance. Good papers give all three.
:::

**Further reading on this topic**

:::books
tinkham | Chapter 8 | Fluctuations from wires to bulk
fossheim | Chapters 9 and 10 | Vortex pairs and duality
larkin | First chapters | The complete theory
:::
