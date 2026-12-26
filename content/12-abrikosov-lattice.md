---
title: "The Upper Critical Field and the Abrikosov Lattice"
part: Part IV · Type II Superconductors
focus: ★★★ Core
time: 8 h
summary: Superconductivity near its highest field. The linear equation and the lowest Landau level; the upper critical field; the periodic solution and the parameter β; magnetisation near the upper field; why the triangular lattice wins; the third critical field and surface superconductivity; and what neutrons see. Project - compute β for every lattice between square and triangular, and draw the energy landscape.
tag: Near the upper critical field the order parameter becomes a regular pattern of zeros, one per flux quantum.
first: 1,2,3
---

Come down from very high field. At what field does the first trace of superconductivity appear, and what does it look like? The answer is one of the most elegant calculations in the subject, and won Abrikosov a share of the 2003 Nobel Prize.

:::start
plain: Just below the upper critical field the superconductor looks like a sheet of dough with holes punched in a regular pattern. As the field goes up, the holes crowd closer until nothing is left between them.
can: derive the upper critical field from a known quantum problem
can: explain the parameter β and why triangles win
can: say why a surface superconducts longest
words: upper critical field, Landau level, Abrikosov parameter, vortex lattice, surface superconductivity, third critical field, form factor
:::

## 12.1 The highest field

Near the transition $\psi$ is small, and the first Ginzburg–Landau equation becomes linear:

$$\frac1{2m^*}(-i\hbar\nabla-q\mathbf A)^2\psi=|\alpha|\psi .$$

This is the Schrödinger equation of a charge in a uniform field. Its energy levels are the Landau levels $\hbar\omega_c(n+\frac12)+\hbar^2k_z^2/2m^*$ with $\omega_c=|q|B/m^*$. A solution exists if $|\alpha|$ equals a level. Lowering the field, the first chance is the lowest level, $n=0$ and $k_z=0$:

$$|\alpha|=\frac{\hbar|q|B}{2m^*}\quad\Rightarrow\quad\boxed{\;\Bctwo=\frac{\Phi_0}{2\pi\xi^2}=\sqrt2\,\kappa\,\Bc\;}$$

At $\Bctwo$ there is one flux quantum per area $2\pi\xi^2$. The cores overlap, and nothing superconducting is left between them. Since $1/\xi^2\propto\Tc-T$, the field rises linearly below $\Tc$. The slope $-\mathrm d\Bctwo/\mathrm dT$ at $\Tc$ is among the first numbers measured for a new material.

:::quiz single
The slope of $\Bctwo$ at $\Tc$ is $-2.5$ T/K, with $\Tc=18$ K. In a dirty material $\Bctwo(0)\approx0.69\,\Tc\,|\mathrm d\Bctwo/\mathrm dT|$. What is $\xi(0)$?
- [ ] 34 nm
- [ ] 8.2 nm
- [x] 3.3 nm
- [ ] 0.5 nm
> $\Bctwo(0)\approx0.69\times18\times2.5=31$ T, and $\xi=\sqrt{\Phi_0/2\pi\Bctwo}=\sqrt{2.07\times10^{-15}/195}=3.3$ nm. These are roughly the numbers of Nb₃Sn.
:::

:::quiz single
How much flux passes through an area $2\pi\xi^2$ at $\Bctwo$?
- [ ] Half a quantum
- [x] One quantum
- [ ] None
- [ ] $\kappa$ quanta
> That's just the formula $\Bctwo=\Phi_0/2\pi\xi^2$: the cores touch.
:::

## 12.2 The periodic solution

The lowest Landau level is hugely degenerate: solutions centred at any $x_n$ have the same energy. Abrikosov combined them into a periodic function,

$$\psi(x,y)=\sum_nC_n\,\ee^{inky}\,\exp\!\left[-\frac{(x-nk\ell^2)^2}{2\ell^2}\right],\qquad\ell^2=\frac{\Phi_0}{2\pi B},$$

with equal $C_n$ for a square lattice and $C_n=1,i,1,i\dots$ (up to phases) for a triangular one. $|\psi|^2$ has one zero per unit cell. Around each zero the phase turns by $2\pi$: these are the vortices.

:::widget lattice
:::

The linear equation can't choose between lattices. The quartic term does. The energy depends on the pattern only through the **Abrikosov parameter**

$$\beta_A=\frac{\langle|\psi|^4\rangle}{\langle|\psi|^2\rangle^2}\ \ge1 ,$$

which measures how uneven the pattern is. Small is good. Square: 1.1803. Triangular: 1.1596. The difference is only 2 %, so weak effects of the crystal can turn the lattice square, and in several materials they do.

:::exercise Compute β for a lattice
On a grid covering one unit cell, write `beta(psi)` for a complex array, and `psi_square(n)` returning the square lattice on an `n` × `n` grid of one cell. Use $\ell=1$, $k=\sqrt{2\pi}$, cell size $\sqrt{2\pi}$ in both directions, $C_n=1$ and terms $n=-8\ldots8$.

```python starter
import numpy as np

def beta(psi):
    return np.mean(abs(psi) ** 4)

def psi_square(n):
    return np.ones((n, n))
```

```python solution
import numpy as np

def beta(psi):
    d = abs(psi) ** 2
    return np.mean(d**2) / np.mean(d) ** 2

def psi_square(n):
    k = np.sqrt(2 * np.pi)
    u = np.arange(n) / n * k
    x, y = np.meshgrid(u, u, indexing="ij")
    return sum(np.exp(1j * m * k * y - (x - m * k) ** 2 / 2) for m in range(-8, 9))
```

```python tests
import numpy as np
check_close(beta(np.ones((4, 4)) * 3j), 1, "a uniform state has beta = 1")
p = psi_square(48)
check_close(beta(p), 1.18034, "the square lattice", tol=1e-4)
check(np.min(abs(p)) < 1e-6 * np.max(abs(p)), "there is a zero in the cell")
check_close(beta(7 * p), beta(p), "the scale of psi doesn't matter")
```

**Line by line.**

- Cell area $2\pi\ell^2$ means exactly one flux quantum.
- Spacing the grid as `arange(n)/n` leaves out the right edge, which equals the left one. For periodic functions the plain mean is then very accurate.
- The zero sits at the centre of the cell, where terms from neighbouring Gaussians cancel.
:::

## 12.3 Magnetisation near the upper field

Including the field made by the currents, the theory gives

$$-\mu_0M=\frac{\Bctwo-B_a}{(2\kappa^2-1)\,\beta_A}.$$

So the magnetisation goes to zero **linearly** at $\Bctwo$: a second-order transition. The slope gives $\kappa$ (this version is called $\kappa_2$). For large $\kappa$ the magnetisation is tiny over most of the range. For Nb₃Sn a few tesla below $\Bctwo$, $\mu_0M$ is a few millitesla: the material is full of field and still superconducting. That's what makes magnets possible.

Together with $\Bcone$ and the area rule of module 5, the whole reversible curve is known in outline: steep fall just above $\Bcone$, long flat tail, straight end at $\Bctwo$.

:::quiz multi
Which statements about $-\mu_0M$ close to $\Bctwo$ hold?
- [x] It vanishes in a straight line
- [x] Its slope is smaller for larger $\kappa$
- [ ] It jumps to zero
- [x] A square lattice would have a slightly smaller magnetisation than a triangular one
> $\beta_A$ is larger for the square lattice, so $M$ is smaller and the energy gain less. The jump at a critical field belongs to type I.
:::

## 12.4 The surface superconducts longer

At a flat surface parallel to the field the boundary condition is $\partial_x\psi=0$. The nucleus can sit at the surface and use its image, and its kinetic energy drops to 0.59 of the bulk value. In 1963 Saint-James and de Gennes found a **third critical field**

$$B_{\rm c3}=1.695\,\Bctwo .$$

Between $\Bctwo$ and $B_{\rm c3}$ a sheath of thickness about $\xi$ carries a supercurrent while the bulk is normal. A resistance measurement can thus show zero far above the bulk $\Bctwo$, and unwary authors have reported it as such. A field perpendicular to the surface, or a coating of normal metal, removes the effect. If $\kappa>0.417$, then $B_{\rm c3}>\Bc$, so even some type I metals have a surface sheath.

:::exercise Find the third critical field
With lengths in $\xi$ and field $b=B/\Bctwo$, a nucleus at distance $x_0$ from the surface obeys $-\psi''+b^2(x-x_0)^2\psi=\epsilon\,\psi$ on $x>0$ with $\psi'(0)=0$, and superconductivity needs $\epsilon=1$. For $b=1$, write `lowest(x0)`, the lowest eigenvalue on a grid from 0 to 10 with `n` points.

```python starter
import numpy as np

def lowest(x0, n=600):
    x = np.linspace(0, 10, n); h = x[1] - x[0]
    H = np.diag(2 / h**2 + (x - x0) ** 2) - np.diag(np.ones(n - 1), 1) / h**2 - np.diag(np.ones(n - 1), -1) / h**2
    return np.linalg.eigvalsh(H)[0]
```

```python solution
import numpy as np

def lowest(x0, n=600):
    h = 10 / n
    x = (np.arange(n) + 0.5) * h                # cell centres: the wall lies between points
    main = 2 / h**2 + (x - x0) ** 2
    main[0] -= 1 / h**2                         # psi'(0) = 0: the mirror point equals the first point
    H = np.diag(main) - np.diag(np.ones(n - 1), 1) / h**2 - np.diag(np.ones(n - 1), -1) / h**2
    return np.linalg.eigvalsh(H)[0]
```

```python tests
import numpy as np
check_close(lowest(5.0), 1.0, "far from the surface: the bulk Landau level", tol=2e-3)
e = min(lowest(q, 300) for q in np.linspace(0.6, 0.95, 15))
check_close(e, 0.5901, "the best place gives 0.590", tol=1e-3)
check_close(1 / e, 1.695, "Bc3/Bc2", tol=4e-3)
```

**Line by line.**

- A zero slope at the wall means that the point just outside mirrors the first one. That removes one of the two "springs" of the first cell.
- The starter's matrix silently sets $\psi=0$ outside. Then the surface hurts instead of helping, and the eigenvalue is always above 1.
- The energy scales with $b$, so $\epsilon=0.59\,b=1$ gives $b=1.695$. The best position is $x_0=0.77\,\xi$.
:::

:::quiz single
Resistance in a parallel field is zero up to 1.6 times the $\Bctwo$ found from the specific heat. What is the likely reason?
- [x] Surface superconductivity
- [ ] The sample is type I
- [ ] A second superconducting phase with exactly this field is certain
- [ ] The specific heat is wrong
> $B_{c3}=1.695\,\Bctwo$. A thin surface sheath shorts the resistance but has no measurable heat capacity.
:::

## 12.5 What neutrons see

The field of the lattice is periodic, so neutrons, which have a magnetic moment, show Bragg peaks at tiny angles. The peak positions give the lattice type and spacing. The intensity is proportional to the square of the **form factor**, the Fourier component of the field,

$$F(\mathbf G)\approx\frac{B}{1+\lambda^2G^2}\,\ee^{-cG^2\xi^2},$$

so one experiment measures $\lambda$ and $\xi$ in the bulk. The first such experiment, by Cribier and others in 1964, proved Abrikosov right. Muon spin rotation gives the distribution of field values instead (module 31).

## This module on one page

- $\Bctwo=\Phi_0/2\pi\xi^2$ is the lowest Landau level of the pair wave function.
- The lattice is a sum of Gaussians with one zero per flux quantum.
- $\beta_A=1.1596$ (triangular) beats 1.1803 (square).
- $-\mu_0M=(\Bctwo-B)/[(2\kappa^2-1)\beta_A]$ near $\Bctwo$.
- $B_{\rm c3}=1.695\,\Bctwo$ in a thin sheath at parallel surfaces.

| Common mistake | Better |
|---|---|
| Reading $\Bctwo$ from the start of the resistive drop in a parallel field | It may be $B_{\rm c3}$ |
| "Triangular always" | Crystal anisotropy can make it square |

## Challenge questions

**1.** Why does a type I superconductor also have a field $\Bctwo$?

:::answer
The linear equation doesn't know about types. For $\kappa<1/\sqrt2$, $\Bctwo<\Bc$. Coming from high field, the normal state is metastable below $\Bc$ until $\Bctwo$ (or $B_{\rm c3}$ at the surface), where it becomes unstable everywhere. This is the limit of supercooling.
:::

**2.** In layered or two-band materials $\Bctwo(T)$ may curve *upward* near $\Tc$. What could cause it?

:::answer
Two bands with different coherence lengths: near $\Tc$ the long one dominates, and at higher field the short one takes over. Other causes are a change from three-dimensional to layered behaviour, or a rounding of the transition. A straight Ginzburg–Landau line assumes a single $\xi$.
:::

## Plan your project: which lattice wins?

Every lattice with one vortex per cell is described by a complex number $\tau$ (the ratio of its two edges). Compute $\beta_A(\tau)$ over the region between square and triangular, find the minimum and look for the saddle.

**Plan before you code.** A classical formula sums over all lattice vectors: $\beta_A=\sum_{m,n}\exp\!\left(-\frac{\pi}{\operatorname{Im}\tau}|m+n\tau|^2\right)$. Square: $\tau=i$. Triangular: $\tau=\ee^{i\pi/3}$.

:::answer Full solution with line-by-line explanation
```python
import numpy as np

m, n = np.meshgrid(np.arange(-8, 9), np.arange(-8, 9))

def beta(tau):
    return np.exp(-np.pi / tau.imag * abs(m + n * tau) ** 2).sum()

def beta_grid(tau, N=60):                           # the same number from the wave function itself
    k = np.sqrt(2 * np.pi * tau.imag)               # l = 1, one quantum per cell
    x = np.arange(N) / N * k
    y = np.arange(N) / N * 2 * np.pi / k
    X, Y = np.meshgrid(x, y, indexing="ij")
    p = sum(np.exp(1j * (j * k * Y + np.pi * tau.real * j * (j - 1)) - (X - j * k) ** 2 / 2) for j in range(-8, 10))
    d = abs(p) ** 2
    return np.mean(d**2) / np.mean(d) ** 2

for name, t in [("square", 1j), ("triangular", np.exp(1j * np.pi / 3)), ("rectangle 1:2", 2j)]:
    print(f"{name:14s} beta = {beta(t):.6f}   from the wave function: {beta_grid(t):.6f}")

print("rhombic lattices, |tau| = 1:")
for deg in (50, 55, 60, 65, 75, 90):
    print(f"  angle {deg:3d}   beta = {beta(np.exp(1j*np.radians(deg))):.5f}")

best = min((beta(a + 1j * b), a, b) for a in np.linspace(0, 1, 101) for b in np.linspace(0.5, 1.5, 101))
print(f"minimum on a grid: beta = {best[0]:.5f} at tau = {best[1]:.2f} + {best[2]:.2f} i")
e = 1 / beta(np.exp(1j * np.pi / 3)) - 1 / beta(1j)
print(f"the triangular lattice gains {100*e*beta(1j):.2f} % more energy than the square one")
```

The program prints:

```text
square         beta = 1.180341   from the wave function: 1.180341
triangular     beta = 1.159595   from the wave function: 1.159595
rectangle 1:2  beta = 1.424797   from the wave function: 1.424797
rhombic lattices, |tau| = 1:
  angle  50   beta = 1.17323
  angle  55   beta = 1.16248
  angle  60   beta = 1.15960
  angle  65   beta = 1.16160
  angle  75   beta = 1.17141
  angle  90   beta = 1.18034
minimum on a grid: beta = 1.15960 at tau = 0.50 + 0.87 i
the triangular lattice gains 1.79 % more energy than the square one
```

**Line by line.**

- The sum converges after a few terms, because the exponent grows as the distance squared.
- `beta_grid` computes the same ratio directly from Abrikosov's wave function. The phase $\pi\operatorname{Re}\tau\,j(j-1)$ shifts neighbouring rows. Agreement of two independent routes is the real test.
- Along $|\tau|=1$ the square lattice is a local maximum and the triangular one the minimum. So the square lattice isn't even metastable in an isotropic superconductor.
- Near $\Bctwo$ the energy gain is proportional to $1/\beta_A$.
:::

**Going further.** Add a term that favours fourfold symmetry and find the strength at which the square lattice wins.

## The research frontier

In very clean materials at the highest fields the electrons' own Landau levels start to matter, and theory predicts that superconductivity could return beyond the usual $\Bctwo$. In URhGe and UTe₂ superconductivity does reappear at tens of tesla. The mechanism there is probably magnetic, but such observations keep the old formula under scrutiny.

**Read next.** Module 13: complete magnetisation curves, anisotropy and the limits of the upper field.

## Ten books, one chapter

:::merge
all: Lowest Landau level, periodic order parameter, and the triangular lattice as the best choice.
tinkham 4:12.1,12.2,12.4; 5:12.3 | derives nucleation in bulk, at surfaces and in films, and the periodic state.
degennes 6:12.1,12.2,12.3,12.4 | contains the co-discoverer's own account of surface superconductivity.
ketterson 10:12.1; 13:12.4; 14:12.2,12.3 | gives each step its own short chapter.
annett 4:12.1,12.2 | explains the lattice clearly without heavy algebra.
poole 6:12.1,12.2 | lists results for many cases.
rose 12:12.1,12.3; 13:12.4 | describes the magnetisation and the surface sheath in words.
fossheim 7:12.1,12.2 | connects with fluctuations and vortex matter.
combescot 6:12.1,12.2 | gives a modern derivation.
mangin 6:12.1,12.3 | concentrates on fields and magnetisation curves.
differ: Abrikosov's first paper found the square lattice, owing to a numerical slip. Kleiner, Roth and Autler showed in 1964 that the triangular one is better. Some older texts still draw squares.
:::

**Further reading on this topic**

:::books
tinkham | Chapter 4, linearised equation, and Chapter 5 | From nucleation to magnetisation
degennes | Chapter 6 | The original view of the surface sheath
brandt | Sections on the ideal lattice | Exact solutions between the two critical fields
:::
