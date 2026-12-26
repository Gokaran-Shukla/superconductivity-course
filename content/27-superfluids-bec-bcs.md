---
title: "Superfluids and the BEC–BCS Crossover"
part: Part VII · Materials and Unconventional Superconductors
focus: ★★☆ Important
time: 7 h
summary: The relatives of superconductors. Bose–Einstein condensation; interactions and the Bogoliubov spectrum; superfluid helium-4, its excitations and Landau's critical velocity; quantised circulation; superfluid helium-3 with p-wave pairs; cold Fermi gases and the smooth path from Cooper pairs to molecules; and what all this teaches about superconductors. Project - gap, chemical potential and critical regimes across the crossover.
tag: Liquid helium and ultracold gases show the same order as superconductors, without the charge.
first: 1,2,3
---

Take the charge away from a superconductor and you get a superfluid. Helium-4 flows without friction below 2.17 K, helium-3 below 0.0025 K, and clouds of lithium atoms at a millionth of a degree. In these systems one can turn knobs that are fixed in a metal, above all the strength of the attraction.

:::start
plain: In one kind of superfluid the dancers are born as couples and only need to find the rhythm. In the other they're single and pair up across the whole hall. Experiments with cold atoms can turn one kind into the other smoothly.
can: compute when a gas of bosons condenses
can: explain why a superfluid has a highest speed
can: describe the crossover from Cooper pairs to molecules
words: Bose–Einstein condensate, superfluid, Bogoliubov spectrum, roton, critical velocity, quantised circulation, BEC–BCS crossover, Feshbach resonance
:::

## 27.1 Bose–Einstein condensation

Bosons may share a state. Cool a gas of density $n$ until the thermal wavelength $\lambda_T=h/\sqrt{2\pi mk_BT}$ reaches the distance between the particles. Then a finite fraction gathers in the lowest state:

$$n\lambda_T^3=\zeta(3/2)=2.612,\qquad \kB T_{BEC}=\frac{2\pi\hbar^2}{m}\left(\frac{n}{2.612}\right)^{2/3},\qquad\frac{n_0}n=1-\left(\frac{T}{T_{BEC}}\right)^{3/2}.$$

For the density of liquid helium the formula gives 3.1 K, not far from the measured 2.17 K. For dilute rubidium vapour it is below a microkelvin, reached in 1995 by Cornell, Wieman and Ketterle.

An *ideal* Bose gas isn't superfluid, though: any flow, however slow, can lose energy. The repulsion between the particles makes the difference. Bogoliubov (1947) found the spectrum

$$E_k=\sqrt{\epsilon_k(\epsilon_k+2gn)},\qquad\epsilon_k=\frac{\hbar^2k^2}{2m},$$

which is sound-like, $E=\hbar ck$, for long waves with $c=\sqrt{gn/m}$. His method, mixing a particle with a hole, is the ancestor of the one used for superconductors in module 17.

:::exercise Condensation temperature
Write `t_bec(n, m)` in kelvin, for density in m⁻³ and mass in kg.

```python starter
import numpy as np
from sc import HBAR, KB

def t_bec(n, m):
    return HBAR**2 / (m * KB) * n ** (2 / 3)
```

```python solution
import numpy as np
from sc import HBAR, KB

def t_bec(n, m):
    return 2 * np.pi * HBAR**2 / (m * KB) * (n / 2.6123753) ** (2 / 3)
```

```python tests
u = 1.66053907e-27
check_close(t_bec(2.18e28, 4.0026 * u), 3.13, "helium at the density of the liquid", tol=0.02)
check_close(t_bec(2.5e18, 86.909 * u) * 1e9, 34.0, "a dilute rubidium gas: tens of nanokelvin", tol=0.5)
```

**Line by line.**

- Solve $n\lambda_T^3=2.612$ for $T$.
- For pairs in a superconductor the formula with $n/2$ and $2m$ would give thousands of kelvin. Weakly coupled pairs break long before that. This is another proof that $\Tc$ of ordinary superconductors isn't a condensation of ready-made pairs.
:::

## 27.2 The critical velocity

Landau's argument (1941): a liquid flowing past a wall with speed $v$ can slow down only by creating an excitation. In the frame of the wall its energy is $E(p)-pv$ at best. This must be negative, so the flow is safe for

$$v<v_c=\min_p\frac{E(p)}{p}.$$

- Ideal gas: $E=p^2/2m$, $v_c=0$.
- Bogoliubov gas: $v_c=c$, the speed of sound.
- Helium-4: the spectrum dips at the **roton** ($\Delta_r/\kB=8.65$ K at $k=1.92$ Å⁻¹), which gives about 58 m/s.
- Superconductor: $v_c\approx\Delta/\hbar k_F$, the depairing velocity.

In practice the flow of helium breaks down much earlier by forming vortices.

:::widget helium
:::

Helium shows more wonders: it climbs over the wall of a beaker, conducts heat without a temperature gradient, and carries **second sound**, a wave of temperature in which normal and super parts move against each other.

:::quiz single
Why can a superfluid flow past an obstacle without friction although its atoms feel the obstacle?
- [ ] The atoms don't interact with the wall
- [ ] It has no mass
- [x] There is no excitation that would lower the energy, as long as the flow is slow enough
- [ ] Friction acts, but it's too small to measure
> Friction means giving energy to excitations. The spectrum forbids it below $v_c$.
:::

:::quiz single
A Bose gas without any interaction flows past a tiny obstacle. Is it superfluid?
- [x] No, its critical velocity is zero
- [ ] Yes, below $T_{BEC}$
- [ ] Yes, always
- [ ] Only if it rotates
> $E/p=p/2m$ can be made as small as you like. Interactions turn the spectrum into sound, with $v_c>0$.
:::

## 27.3 Circulation

The wave function is single-valued here as well. Without charge there is no vector potential, and the *circulation* is quantised:

$$\oint\mathbf v_s\cdot\mathrm d\mathbf l=n\frac hm\quad(^4\text{He: }9.97\times10^{-8}\ \mathrm{m^2/s}).$$

For pairs of fermions the mass is $2m$. A rotating bucket of superfluid fills with a lattice of vortices with density $2\Omega/(h/m)$. Rotation plays the role of the magnetic field, and the bucket always behaves as a type II superconductor with $\lambda\to\infty$, since nothing screens. The threshold for the first vortex is tiny.

| Superconductor | Superfluid |
|---|---|
| field $B$ | rotation $2m\Omega/q$ |
| flux quantum $h/2e$ | circulation quantum $h/m$ |
| penetration depth $\lambda$ | infinite |
| Meissner state | liquid at rest while the bucket turns slowly (Hess–Fairbank effect) |

## 27.4 Helium-3: pairs with structure

³He atoms are fermions. They form pairs below 2.5 mK (Osheroff, Richardson and Lee, 1972). Because atoms strongly repel at short distance, the pair avoids contact: it has angular momentum $\ell=1$ and spin $S=1$. The order parameter isn't one complex number but a 3 × 3 matrix. Several phases exist:

- **B phase**: gap equal in all directions, all three spin states.
- **A phase**: only $\up\up$ and $\dn\dn$ pairs, a gap with two point nodes, and pairs whose orbital momenta all point the same way. This is the model of a *chiral* superfluid.

The theory made for it (Anderson, Morel, Brinkman, Balian, Werthamer, Leggett) is the starting point for unconventional superconductors (module 29). Vortices in ³He come in many kinds, with and without a singular core.

## 27.5 From Cooper pairs to molecules

Make the attraction stronger. Cooper pairs shrink from "much larger than the distance between particles" to "much smaller", until they are molecules that would exist without a Fermi sea. Eagles (1969) and Leggett (1980) saw that the BCS wave function describes *both* ends, if the chemical potential is found together with the gap:

$$\frac{m}{4\pi\hbar^2a}=\sum_k\left[\frac{1}{2\epsilon_k}-\frac{1}{2E_k}\right],\qquad n=\sum_k\left[1-\frac{\xi_k}{E_k}\right].$$

Here $a$ is the **scattering length**, which replaces the poorly defined attraction $V$.

- $1/k_Fa\to-\infty$: BCS. $\mu=E_F$, tiny gap $\propto\ee^{-\pi/2k_F|a|}$.
- $1/k_Fa\to+\infty$: a BEC of molecules. $\mu$ is negative, half the binding energy.
- In between nothing sharp happens for s-wave pairs: a **crossover**. At $1/k_Fa=0$ (the *unitary* gas) the only length is the distance between particles.

:::quiz multi
Which statements about the unitary Fermi gas are true?
- [x] All its energies are universal multiples of $E_F$
- [x] The size of the pairs is comparable with the distance between atoms
- [ ] There is a phase transition between BCS and BEC sides
- [x] Its $\Tc/T_F\approx0.17$ is higher than that of any known superconductor
> With $T_F\sim50\,000$ K a metal with the same ratio would superconduct at 8000 K. For real materials the ratio is $10^{-4}$ (Al) to about 0.05 (cuprates), and in some low-density and twisted systems it goes up to about 0.1.
:::

:::quiz single
What happens to the chemical potential when the attraction becomes so strong that molecules form?
- [ ] It becomes infinite
- [ ] It stays at $E_F$
- [x] It becomes negative, about minus half the binding energy
- [ ] It becomes zero and stays there
> Adding one more pair adds a molecule with energy $-E_b$, so $2\mu=-E_b$.
:::

## 27.6 Atoms with a knob

In gases of ⁶Li or ⁴⁰K a magnetic field moves a molecular level through the energy of two free atoms: a **Feshbach resonance** changes $a$ from $-\infty$ to $+\infty$. Between 2003 and 2005 several groups condensed molecules, then pairs on the BCS side, and finally saw a vortex lattice on all sides of the resonance: proof of superfluidity throughout.

If the numbers of up and down atoms differ, pairs and unpaired atoms separate in the trap. This is the cold-atom version of the spin limit of module 13.

## This module on one page

- Condensation at $n\lambda_T^3=2.612$. Interactions make the condensate superfluid.
- $v_c=\min E/p$. Rotons limit helium-4 to about 58 m/s.
- Circulation comes in units $h/m$.
- ³He: triplet p-wave pairs with several phases.
- BCS and BEC are two ends of one line, with $\mu$ from $E_F$ to negative.

| Common mistake | Better |
|---|---|
| "Superfluidity is Bose–Einstein condensation" | An ideal condensate isn't superfluid, and a 2D superfluid has no condensate |
| "$\Tc$ rises without limit with attraction" | On the BEC side it saturates at $T_{BEC}$ of the molecules |

## Challenge questions

**1.** Where does the gap in the spectrum sit when $\mu<0$?

:::answer
$E_k=\sqrt{(\epsilon_k-\mu)^2+\Delta^2}$ has its minimum at $\epsilon_k=\mu$ for $\mu>0$, with value $\Delta$. For $\mu<0$ the minimum is at $k=0$ with $\sqrt{\mu^2+\Delta^2}$. The change happens at $1/k_Fa\approx0.55$ in mean-field theory. For p-wave pairs the same point is a true topological transition.
:::

**2.** Why does rotating helium stay at rest at low speed?

:::answer
In the rotating frame the energy is $E-\Omega L$. The first vortex carries $L=\hbar$ per atom and costs $\frac{\pi\rho_s\hbar^2}{m^2}\ln\frac Ra$ per length. It pays only above $\Omega_{c1}=\frac{\hbar}{mR^2}\ln\frac Ra$, about $10^{-3}$ rad/s for a bucket of 1 cm. This is exactly the argument for $\Bcone$.
:::

## Plan your project: across the crossover

Solve the two equations at $T=0$ in units of $E_F$ and $k_F$. Make a table of $\mu$, $\Delta$ and pair size against $1/k_Fa$, find where $\mu=0$, and compare both ends with the known limits.

**Plan before you code.** Choose $x=\mu/\Delta$ as the parameter: both equations become integrals that depend only on $x$, no root search needed. With $\epsilon=\Delta k^2$: $I_1=\int k^2\left[\frac{1}{E}-\frac1{k^2}\right]\mathrm dk$ and $I_2=\int k^2\left[1-\frac{\xi}E\right]\mathrm dk$, with $\xi=k^2-x$, $E=\sqrt{\xi^2+1}$. Then $\Delta=\left(\frac{2}{3I_2}\right)^{2/3}$ and $\frac1{k_Fa}=-\frac2\pi\sqrt\Delta\,I_1$.

:::answer Full solution with line-by-line explanation
```python
import numpy as np

s = np.linspace(0, 1, 400001)[1:-1]
def integrate(f):                                 # integral from 0 to infinity with k = s/(1-s)
    k = s / (1 - s)
    y = f(k) / (1 - s) ** 2
    return np.sum(y) * (s[1] - s[0])

def point(x):                                     # x = mu / Delta
    xi = lambda k: k**2 - x
    E = lambda k: np.sqrt(xi(k) ** 2 + 1)
    I1 = integrate(lambda k: k**2 * (1 / E(k) - 1 / k**2))
    I2 = integrate(lambda k: k**2 * (1 / (E(k) * (E(k) + xi(k)))))        # = k^2 (1 - xi/E), stable form
    D = (2 / (3 * I2)) ** (2 / 3)                 # Delta / E_F from the density
    # pair size: xi^2 = <psi| r^2 |psi>/<psi|psi> with psi_k ~ 1/E_k
    num = integrate(lambda k: k**2 * (2 * k * xi(k) / E(k) ** 3) ** 2)
    den = integrate(lambda k: k**2 / E(k) ** 2)
    return -2 / np.pi * np.sqrt(D) * I1, x * D, D, np.sqrt(num / den / D)

print("1/kF a     mu/EF    Delta/EF   pair size * kF   regime")
for x in (12, 4, 1.5, 0.8604, 0.3, 0.0, -0.5, -1.5, -4):
    y, mu, D, size = point(x)
    print(f"{y:7.3f}  {mu:8.4f}  {D:8.4f}   {size:10.2f}       {'BCS side' if y < -0.05 else 'unitary' if y < 0.05 else 'BEC side'}")

y, mu, D, size = point(12)
print(f"BCS limit:  Delta = 8/e^2 exp(pi/(2 kF a)) = {8/np.e**2*np.exp(np.pi/2*y):.4f}, computed {D:.4f}")
y, mu, D, size = point(-4)
print(f"BEC limit:  mu = -1/(kF a)^2 = {-y**2:.4f}, computed {mu:.4f} (half the molecular binding energy)")
lo, hi = -0.5, 0.5
print(f"mu = 0 at 1/kF a = {point(0.0)[0]:.3f}")
```

The program prints:

```text
1/kF a     mu/EF    Delta/EF   pair size * kF   regime
 -1.626    0.9913    0.0826         8.55       BCS side
 -0.912    0.9426    0.2357         3.00       BCS side
 -0.292    0.7663    0.5108         1.42       BCS side
  0.000    0.5906    0.6864         1.10       unitary
  0.341    0.2732    0.9106         0.87       BEC side
  0.553    0.0000    1.0518         0.77       BEC side
  0.925   -0.6436    1.2871         0.62       BEC side
  1.623   -2.5043    1.6695         0.41       BEC side
  3.023   -9.0708    2.2677         0.23       BEC side
BCS limit:  Delta = 8/e^2 exp(pi/(2 kF a)) = 0.0841, computed 0.0826
BEC limit:  mu = -1/(kF a)^2 = -9.1407, computed -9.0708 (half the molecular binding energy)
mu = 0 at 1/kF a = 0.553
```

**Line by line.**

- Measuring energies in $\Delta$ leaves one parameter, $x$. Density then fixes $\Delta/E_F$, and the first equation gives the scattering length.
- `1/(E(E+xi))` equals $1-\xi/E$ but avoids the difference of two nearly equal numbers at large $k$.
- The pair size falls from many times $1/k_F$ on the BCS side to about 1 at unitarity and below on the BEC side.
- Both limits agree with the formulas: the exponential gap, and a chemical potential of half the binding energy of a molecule.
- At unitarity mean-field theory gives $\mu=0.59E_F$ and $\Delta=0.69E_F$. Experiment and Monte Carlo give 0.37 to 0.38 and about 0.45. The trend is right, the numbers aren't: fluctuations matter here.
:::

**Going further.** Add temperature: solve the BCS equation for $T^*$ (pair formation) and compare with $T_{BEC}$ on the molecular side.

## The research frontier

Quantum gas microscopes now photograph single pairs in Fermi gases. In solids, gate-tuned Li$_x$ZrNCl and twisted trilayer graphene have been moved from the BCS side towards the crossover. In FeSe-based compounds the gap is unusually large compared with the tiny Fermi energy, and the band dispersion shows features expected near the crossover.

**Read next.** Module 28: the conventional superconductors, from aluminium to hydrides.

## Ten books, one chapter

:::merge
all: Superfluids and superconductors share a condensate with a phase. Charge, mass and pair size make the differences.
annett 1:27.1; 2:27.2,27.3; 7:27.4 | builds the whole book on this unity, starting with condensates and helium.
combescot 7:27.1,27.2,27.3; 8:27.5,27.6 | gives the best account of the crossover, his own research field.
ketterson 23:27.4; 51:27.4; 53:27.4; 54:27.2 | treats helium-3 and collective modes in detail.
degennes 4:27.2 | mentions the critical velocity.
fossheim 4:27.1 | discusses condensates and their order.
tinkham 10:27.4 | touches triplet pairing briefly.
differ: Whether the course begins with bosons (Annett) or ends with them (most others). Both ways work. Here they come after BCS theory, so that the comparison is possible.
:::

**Further reading on this topic**

:::books
annett | Chapters 1, 2 and 7 | Condensates and helium for beginners
combescot | Chapters 7 and 8 | Bose condensates and cold Fermi gases
tilley | All | Helium and superconductors side by side
:::
