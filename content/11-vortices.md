---
title: "Vortices and the Lower Critical Field"
part: Part IV · Type II Superconductors
focus: ★★★ Core
time: 8 h
summary: The basic object of type II superconductivity. Structure of a single vortex, its core, its current and its field; the line energy; the lower critical field and why it is so small for large κ; forces between vortices; the triangular arrangement; entry over the surface barrier; vortices in thin films; and how they are seen. Project - solve the Ginzburg–Landau equations for one vortex and obtain the lower critical field for every κ.
tag: A thin thread of normal metal with one flux quantum, surrounded by a whirl of supercurrent.
first: 1,2,3,4
---

When walls gain energy, flux divides until it can't divide further: one quantum per thread. The result is a **vortex**, also called a flux line or fluxon. Everything special about type II superconductors, in magnets as well as in cuprates, is about how vortices sit, push each other and move.

:::start
plain: Think of the whirl over a bathtub drain. In the middle is a hole without water, and around it the water turns, faster near the centre. In a superconductor the hole is a thread of normal metal, the water is the paired electrons, and each whirl carries exactly one unit of magnetic flux.
can: draw the profile of a vortex and label its two lengths
can: calculate the energy of a vortex and the field at which it enters
can: explain why vortices repel and form a lattice
words: vortex, vortex core, flux quantum, line energy, lower critical field, vortex lattice, surface barrier, mixed state
:::

## 11.1 One vortex

Let the phase of the order parameter turn by $2\pi$ around a line, $\psi=\psi_\infty f(r)\,\ee^{i\phi}$. On the line itself the phase is undefined, so $\psi$ must be zero there. This gives

- a **core** of radius about $\xi$, where $f$ rises from 0 to 1, starting linearly in $r$,
- a **circulating current** around it, with pair velocity $\hbar/m^*r$ for $r<\lambda$,
- a **field** along the line, which decays over $\lambda$ as the currents screen it.

Far from the core no current flows, so the fluxoid rule gives a total flux of exactly $\Phi_0$.

For $\kappa\gg1$ the core is a thin line, and outside it the London equation holds with a source:

$$\mathbf B-\lambda^2\nabla^2\mathbf B=\Phi_0\,\delta^2(\mathbf r)\,\hat z\quad\Rightarrow\quad B(r)=\frac{\Phi_0}{2\pi\lambda^2}K_0\!\left(\frac r\lambda\right).$$

$K_0$ is a modified Bessel function: $K_0(x)\approx\ln(1.12/x)$ for small $x$ and $\sqrt{\pi/2x}\,\ee^{-x}$ for large $x$. The logarithm is cut off at $r\approx\xi$ by the core.

:::widget vortex
:::

:::quiz multi
Which statements about a single vortex in a material with $\kappa=50$ are right?
- [x] Its magnetic field reaches much farther than its core
- [x] It carries the flux $h/2e$
- [ ] The field at its centre is about $\Bctwo$
- [x] The current circulates and falls roughly as $1/r$ between $\xi$ and $\lambda$
> The field at the centre is $\frac{\Phi_0}{2\pi\lambda^2}\ln\kappa$, about $2\Bcone$. $\Bctwo$ is larger by a factor of thousands here.
:::

## 11.2 The energy per length

The energy of the field and of the currents outside the core is, per length,

$$\varepsilon_1=\frac{\Phi_0^2}{4\pi\mu_0\lambda^2}\left(\ln\kappa+c\right),\qquad c\approx0.50 ,$$

where $c$ comes from the core and is known from solving the full equations. Note the size: for $\lambda=100$ nm the energy is close to $10^{-10}$ J/m, a few hundredths of an electronvolt per ångström. Two consequences:

- The energy goes as $\Phi^2$. A vortex with **two** quanta costs four times as much as one, so it splits into two. (For type I the balance is different, and large bundles win.)
- A vortex is like a stretched string with tension $\varepsilon_1$. It stays straight unless something pulls on it.

:::exercise Field and energy of a vortex
Write `b_vortex(r, lam)` for the London field and `line_energy(lam, xi)` for $\varepsilon_1$ in J/m. The library has `sc.bessel_k0`.

```python starter
import numpy as np
import sc

def b_vortex(r, lam):
    return sc.PHI0 / (np.pi * lam**2) * np.exp(-r / lam)

def line_energy(lam, xi):
    return sc.PHI0**2 / (4 * np.pi * lam**2) * np.log(lam / xi)
```

```python solution
import numpy as np
import sc

def b_vortex(r, lam):
    return sc.PHI0 / (2 * np.pi * lam**2) * sc.bessel_k0(np.asarray(r) / lam)

def line_energy(lam, xi):
    return sc.PHI0**2 / (4 * np.pi * sc.MU0 * lam**2) * (np.log(lam / xi) + 0.5)
```

```python tests
import numpy as np
import sc
lam = 100e-9
r = np.linspace(1e-12, 25 * lam, 40001)
b = b_vortex(r, lam) * 2 * np.pi * r
check_close(np.sum((b[1:] + b[:-1]) / 2 * np.diff(r)) / sc.PHI0, 1, "the total flux is one quantum", tol=1e-3)
check_close(b_vortex(lam, lam) * 1e3, 13.856, "field at r = lambda in mT", tol=0.01)
check_close(line_energy(100e-9, 5e-9) * 1e11, 9.466, "energy in 1e-11 J/m", tol=0.01)
check(line_energy(100e-9, 5e-9) > line_energy(200e-9, 5e-9), "a longer lambda makes vortices cheaper")
```

**Line by line.**

- The integral of $K_0(x)\,x$ from 0 to infinity is 1, which gives the total flux.
- The factor $\mu_0$ in the denominator turns field squared into energy. Without it the starter's result has the wrong unit.
- Check the comparison with $\kB T$: at 77 K, $\kB T=10^{-21}$ J, the energy of only 0.01 nm of vortex here. Long vortices are never made by heat alone, but short pancakes in layered materials are (module 15).
:::

:::quiz single
Why does a vortex with two flux quanta split into two in a type II superconductor?
- [ ] Because of the crystal
- [x] The energy grows as the square of the flux, so two single ones cost only half as much
- [ ] Pairs repel
- [ ] The flux isn't conserved
> $\varepsilon\propto\Phi^2$: $(2\Phi_0)^2=4\Phi_0^2$ against $2\Phi_0^2$.
:::

## 11.3 The lower critical field

In an applied field $H$ a vortex gains $\Phi_0H$ per length from the source. It pays off when $\Phi_0H>\varepsilon_1$, so

$$\boxed{\;\Bcone=\frac{\mu_0\varepsilon_1}{\Phi_0}=\frac{\Phi_0}{4\pi\lambda^2}\left(\ln\kappa+0.50\right)\;}\qquad(\kappa\gg1).$$

Compare with $\Bctwo=\Phi_0/2\pi\xi^2$: the lower field is set by $\lambda$, the upper one by $\xi$. A useful rule for large $\kappa$ is

$$\Bcone\,\Bctwo\approx\Bc^2\,(\ln\kappa+0.50).$$

So a material with a huge $\Bctwo$ always has a tiny $\Bcone$. For Nb₃Sn, 28 T and about 0.1 T or less. For YBCO, about 120 T and a few hundredths of a tesla.

:::quiz single
Alloying doubles $\lambda$ and halves $\xi$. What happens to the critical fields?
- [ ] All of them rise
- [ ] $\Bcone$ rises fourfold, $\Bctwo$ falls
- [x] $\Bctwo$ rises fourfold, $\Bcone$ falls to roughly a third, $\Bc$ stays the same
- [ ] Only $\kappa$ changes
> $\Bctwo\propto1/\xi^2$ (×4). $\Bcone\propto(\ln\kappa+0.5)/\lambda^2$: a quarter times a somewhat larger logarithm. $\Bc\propto1/\lambda\xi$ is unchanged, as it must be, since dirt doesn't change the condensation energy.
:::

## 11.4 Forces between vortices

The current of one vortex passes the other and pushes on its flux with the **Lorentz force** per length

$$\mathbf f=\mathbf J\times\Phi_0\hat z .$$

For two parallel vortices the interaction energy is $\frac{\Phi_0^2}{2\pi\mu_0\lambda^2}K_0(r/\lambda)$, always repulsive for equal orientation and attractive for opposite ones, which then annihilate. (For $\kappa<1/\sqrt2$ the overlap of the cores would win and the force would be attractive.)

Repelling objects at a given density choose the arrangement in which each keeps its neighbours farthest away: the **triangular lattice**. Its spacing follows from one quantum per cell,

$$a_\triangle=1.075\sqrt{\frac{\Phi_0}{B}}\qquad(49\ \text{nm at }1\ \mathrm T).$$

:::exercise The equilibrium of a few vortices
Vortices in a round trap feel the repulsion above and a harmonic pull to the centre. In scaled units the energy is $U=\sum_ir_i^2+\sum_{i<j}K_0(r_{ij})$. Write `energy(P)` for an array of shape `(N, 2)`.

```python starter
import numpy as np
import sc

def energy(P):
    return np.sum(P**2)
```

```python solution
import numpy as np
import sc

def energy(P):
    P = np.asarray(P, float)
    U = np.sum(P**2)
    for i in range(len(P)):
        for j in range(i + 1, len(P)):
            U += sc.bessel_k0(np.linalg.norm(P[i] - P[j]))
    return U
```

```python tests
import numpy as np
import sc
def ring(n, r, centre=False):
    t = 2 * np.pi * np.arange(n) / n
    P = r * np.column_stack([np.cos(t), np.sin(t)])
    return np.vstack([P, [0, 0]]) if centre else P
check_close(energy(ring(2, 0.5)), 0.5 + sc.bessel_k0(1.0), "two vortices", tol=1e-9)
best = lambda n, c: min(energy(ring(n, r, c)) for r in np.linspace(0.3, 2.0, 60))
check(best(3, False) < best(2, True), "three vortices prefer a triangle to a line")
check(best(7, False) > best(6, True), "seven prefer a hexagon with one in the middle")
```

**Line by line.**

- The double loop counts each pair once.
- Seven vortices already form a piece of a triangular lattice. Such shells have been photographed in small discs.
:::

:::quiz single
The field is raised from 1 T to 4 T. How does the vortex spacing change?
- [ ] It falls to a quarter
- [ ] It doubles
- [ ] It stays the same
- [x] It halves
> $a=1.075\sqrt{\Phi_0/B}$: 49 nm at 1 T, 24 nm at 4 T.
:::

## 11.5 Getting in: the surface barrier

A vortex near a flat surface is attracted to it, as if by an image vortex of opposite sign outside. The applied field pushes it inward. Together they make a barrier, first described by Bean and Livingston. At a perfect surface vortices can't enter at $\Bcone$ but only near $\Bc$, when the barrier vanishes. Rough surfaces, corners and scratches lower the entry field. The way out has no such delay, so even an unpinned sample can show hysteresis.

For accelerator cavities this is good news: niobium cavities run above $\Bcone$ for a short time without vortices getting in (module 30).

## 11.6 Films and pictures

In a film with $d\ll\lambda$ the currents of a vortex spread over the Pearl length $\Lambda=2\lambda^2/d$, and its field looks from outside like that of a magnetic charge. The interaction falls only as $1/r$.

How do we see vortices?

| Method | What it sees |
|---|---|
| Bitter decoration | fine iron smoke settles on the field maxima (first pictures: Essmann and Träuble 1967) |
| Neutron scattering | Bragg peaks of the lattice, in the bulk |
| Scanning tunnelling microscopy | the electron states in the core, on a scale of $\xi$ |
| Magnetic force, Hall and SQUID microscopy | the field on a scale of $\lambda$, and it can drag single vortices |
| Lorentz electron microscopy | moving vortices in thin samples |

:::quiz single
At 10 T a vortex lattice in YBCO has a spacing of 15 nm and $\lambda=150$ nm. Why can't Bitter decoration show it?
- [ ] There are no vortices at 10 T
- [x] The fields of neighbouring vortices overlap almost completely, so the field is nearly uniform
- [ ] The iron melts
- [ ] The cores overlap
> With $a\ll\lambda$ each point feels about a hundred vortices, and the modulation of the field is tiny. The cores ($\xi\approx1.6$ nm) are still well separated, so tunnelling microscopy can see them.
:::

## This module on one page

- A vortex has a core of size $\xi$, currents and field out to $\lambda$, and flux $\Phi_0$.
- $\varepsilon_1=\frac{\Phi_0^2}{4\pi\mu_0\lambda^2}(\ln\kappa+0.5)$ and $\Bcone=\mu_0\varepsilon_1/\Phi_0$.
- $\Bcone$ is set by $\lambda$ and $\Bctwo$ by $\xi$.
- Equal vortices repel and form a triangular lattice, $a=1.075\sqrt{\Phi_0/B}$.
- Surfaces delay the entry of vortices.

| Common mistake | Better |
|---|---|
| Using $\Bcone=\Bc/\kappa$ | $\Bcone=\Bc\,(\ln\kappa+0.5)/\sqrt2\kappa$ |
| Reading $\Bcone$ from the first flux entry | Barrier and shape both shift it |
| "The vortex core is empty" | It's normal metal with bound states (module 21) |

## Challenge questions

**1.** Why does the logarithm appear in the energy?

:::answer
Between $\xi$ and $\lambda$ the velocity falls as $1/r$. The kinetic energy per length is $\int\frac12m^*n v^2\,2\pi r\,\mathrm dr\propto\int_\xi^\lambda\frac{\mathrm dr}r=\ln\kappa$. Each factor of 2 in distance contributes equally. The same logarithm appears for vortices in helium, where the outer limit is the size of the vessel because there is no screening.
:::

**2.** Estimate the number of vortices in a 1 cm² sample at 5 T.

:::answer
$N=BA/\Phi_0=5\times10^{-4}/2.07\times10^{-15}=2.4\times10^{11}$. That's enough to treat vortex matter as a material in its own right, with elastic constants, defects and phase transitions (module 15).
:::

## Plan your project: the lower critical field for every κ

The formula for $\Bcone$ is good only for large $\kappa$. Solve the Ginzburg–Landau equations for a single vortex with $f(r)$ and $a(r)$, get its energy, and make a table of $\Bcone/\Bc$. Check two exact facts: $\Bcone=\Bc$ at $\kappa=1/\sqrt2$, and the constant 0.497 for large $\kappa$.

**Plan before you code.** Units: length $\lambda$, field $\sqrt2\Bc$. Let the vector potential be $A=(1-a(r))/\kappa r$ in units where $a(0)=1$ and $a(\infty)=0$. Then $f''+f'/r-\frac{a^2}{r^2}f+\kappa^2(f-f^3)=0$ and $a''-a'/r-f^2a=0$. When the equations are satisfied, the gradient energy can be eliminated, and $\frac{\Bcone}{\sqrt2\Bc}=\frac{\kappa}{2}\int_0^\infty\left[\frac12(1-f^4)+b^2\right]r\,\mathrm dr$.

:::answer Full solution with line-by-line explanation
```python
import numpy as np
from scipy.linalg import solve_banded

def vortex(kappa, n=3000):
    """f(r), a(r) of one vortex; r in units of lambda on a grid that is fine in the core."""
    xi, R = 1 / kappa, 14.0 + 8 / kappa
    s = np.linspace(0, 1, n)
    r = 0.02 * xi * (np.expm1(s * np.log1p(R / (0.02 * xi))))         # r = 0 ... R, geometric spacing
    f, a = np.tanh(r / xi), (1 + r) * np.exp(-r)
    i = np.arange(1, n - 1)
    hm, hp = r[i] - r[i-1], r[i+1] - r[i]
    cm, cp = 2 / (hm * (hm + hp)), 2 / (hp * (hm + hp))               # second derivative
    dm, dp = -hp / (hm * (hm + hp)), hm / (hp * (hm + hp))            # first derivative
    c0, d0 = -cm - cp, -dm - dp
    for it in range(200):
        F, ab = np.zeros(2 * n), np.zeros((5, 2 * n))
        def put(row, col, val):
            ab[2 + row - col, col] = val
        F[2*i] = (cm + dm/r[i])*f[i-1] + (c0 + d0/r[i])*f[i] + (cp + dp/r[i])*f[i+1] - a[i]**2*f[i]/r[i]**2 + kappa**2*(f[i] - f[i]**3)
        put(2*i, 2*i-2, cm + dm/r[i]); put(2*i, 2*i+2, cp + dp/r[i])
        put(2*i, 2*i, c0 + d0/r[i] - a[i]**2/r[i]**2 + kappa**2*(1 - 3*f[i]**2)); put(2*i, 2*i+1, -2*a[i]*f[i]/r[i]**2)
        F[2*i+1] = (cm - dm/r[i])*a[i-1] + (c0 - d0/r[i])*a[i] + (cp - dp/r[i])*a[i+1] - f[i]**2*a[i]
        put(2*i+1, 2*i-1, cm - dm/r[i]); put(2*i+1, 2*i+3, cp - dp/r[i])
        put(2*i+1, 2*i+1, c0 - d0/r[i] - f[i]**2); put(2*i+1, 2*i, -2*f[i]*a[i])
        F[0], F[1], F[-2], F[-1] = f[0], a[0] - 1, f[-1] - 1, a[-1]
        for q in (0, 1, 2*n-2, 2*n-1):
            put(q, q, 1.0)
        step = solve_banded((2, 2), ab, -F)
        damp = min(1.0, 0.5 / np.max(abs(step)))
        f, a = f + damp * step[::2], a + damp * step[1::2]
        if np.max(abs(step)) < 1e-10:
            break
    b = -np.gradient(a, r)[1:] / r[1:] / kappa                        # field in units of sqrt2 Bc
    return r, f, a, np.append(b[0], b)

def bc1(kappa):                                                       # in units of sqrt2 Bc
    r, f, a, b = vortex(kappa)
    y = (0.5 * (1 - f**4) + b**2) * r
    return kappa / 2 * np.sum((y[1:] + y[:-1]) / 2 * np.diff(r)), b[0]

print(" kappa   Bc1/Bc    2 kappa Bc1/(sqrt2 Bc) - ln kappa   centre field/Bc1")
for k in (1 / np.sqrt(2), 1.0, 2.0, 5.0, 10.0, 30.0, 100.0):
    h, b0 = bc1(k)
    print(f"{k:7.3f}  {h*np.sqrt(2):7.4f}   {2*k*h - np.log(k):16.4f}   {b0/h:26.3f}")
```

The program prints:

```text
 kappa   Bc1/Bc    2 kappa Bc1/(sqrt2 Bc) - ln kappa   centre field/Bc1
  0.707   1.0000             1.3466                        1.000
  1.000   0.8180             1.1568                        1.066
  2.000   0.5490             0.8595                        1.201
  5.000   0.3169             0.6314                        1.370
 10.000   0.2019             0.5522                        1.478
 30.000   0.0921             0.5081                        1.605
100.000   0.0361             0.4985                        1.695
```

**Line by line.**

- The grid is geometric: many points in the core, few outside. The weights `cm, cp, dm, dp` are the finite differences for uneven spacing.
- The two unknowns are interleaved as in module 9, so each Newton step is fast.
- `b` is the field, from the derivative of $a$. The flux is right by construction, since $a$ runs from 1 to 0.
- The first row is the exact border: $\Bcone=\Bc$. This one number tests the code, the units and the formula at once.
- The third column converges to about 0.50 for large $\kappa$. This is the constant $c$ of section 11.2, and at $\kappa=5$ the simple formula is about 6 % too low, at $\kappa=2$ more than 20 %.
- The field in the centre is somewhat less than twice $\Bcone$ for large $\kappa$, a rule used to interpret neutron and muon data.
:::

**Going further.** Give the vortex two quanta (replace $a^2$ by $4a^2$) and show that it costs more than two single ones for $\kappa>1/\sqrt2$ and less for smaller $\kappa$.

## The research frontier

Vortices are now moved one at a time with scanning probes, and may serve as memory bits. In superconductors with topological surface states the core can hold a **Majorana zero mode**, a state shared between two distant vortices. Zero-bias peaks in the cores of Fe(Te,Se) are candidates, though not every vortex shows one, and the interpretation is debated.

**Read next.** Module 12: many vortices, up to the field where superconductivity ends.

## Ten books, one chapter

:::merge
all: One flux quantum, a core of size ξ, currents out to λ, and an entry field set by the line energy.
tinkham 4:11.1; 5:11.1,11.2,11.3,11.4 | is the standard derivation, from the single line to the forces.
degennes 3:11.1,11.2,11.3,11.4,11.5 | is short and strong on the London picture, with the surface barrier.
rose 12:11.1,11.3,11.4 | explains the mixed state in words and drawings.
fossheim 6:11.1,11.2,11.3,11.4; 7:11.1 | works in the London approximation for many vortices.
ketterson 7:11.1,11.4; 8:11.1,11.2,11.3 | connects quantised circulation with the critical field.
annett 4:11.1,11.3 | is a readable introduction.
mangin 6:11.1,11.3,11.4 | calculates profiles and fields step by step.
combescot 6:11.1,11.3 | places vortices in the general theory.
poole 9:11.1,11.2,11.3,11.4 | has numbers, plots and unusual cases.
differ: The constant next to ln κ. London theory with a sharp cut-off gives 0 and early papers 0.08. The numerical solution gives 0.497.
:::

**Further reading on this topic**

:::books
tinkham | Chapter 5 | The central chapter on type II
degennes | Chapter 3 | Vortex forces and the surface barrier
brandt | Opening sections | Vortex solutions at all κ
:::
