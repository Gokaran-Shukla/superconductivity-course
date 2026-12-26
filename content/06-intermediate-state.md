---
title: "The Intermediate State"
part: Part II · Type I Superconductors
focus: ★★★ Core
time: 6 h
summary: What a type I superconductor does when its shape concentrates the field. Why neither phase alone is stable between (1 − N)Bc and Bc; the field inside the normal regions; magnetisation of ellipsoids; walls and their energy; Landau's laminar model and the size of the domains; how the patterns are seen; resistance in the intermediate state; and supercooling. Project - minimise the energy of a plate and find the domain width.
tag: Between two field values a type I sample splits into normal and superconducting layers.
first: 1,2,3,6
---

A long needle of lead switches from superconducting to normal at one field. A lead sphere doesn't. From two thirds of the critical field up to the full value it is neither: it divides itself into fine normal and superconducting regions. This is the **intermediate state**. It's a matter of shape, and shouldn't be confused with the mixed state of type II superconductors.

:::start
plain: Air piles up in front of a wall in the wind, and the field piles up at the waist of a sphere. The waist reaches the critical field first. The sphere can't go normal all at once, so it lets the field through in stripes.
can: say at which field the intermediate state starts for a given shape
can: explain why the field in the normal stripes equals the critical field
can: estimate the width of the stripes
words: intermediate state, demagnetising factor, domain wall, wall energy, laminar structure, supercooling
:::

## 6.1 Why the sample must split

The field at the equator of an ellipsoid is $B_a/(1-N)$ (module 2). It reaches $\Bc$ when

$$B_a=(1-N)\,\Bc .$$

Suppose a layer at the equator turned normal completely. The superconducting part would then be thinner in the direction across the field, the concentration would be weaker, and the field at the new boundary would drop *below* $\Bc$. The normal layer would have to become superconducting again. So a solid normal ring isn't stable, and neither is the full Meissner state. The way out is a fine mixture of both phases.

:::quiz single
A long lead cylinder lies across the field ($N=1/2$), with $\Bc=80$ mT. At which applied field does the intermediate state begin?
- [ ] 80 mT
- [ ] 53 mT
- [x] 40 mT
- [ ] 160 mT
> $(1-N)\Bc=40$ mT. The state lasts until 80 mT, where the cylinder is normal everywhere.
:::

## 6.2 Fields in the intermediate state

Two rules follow from the physics of a flat wall between the phases:

1. In the superconducting layers $B=0$.
2. In the normal layers $B=\Bc$. If it were larger, the wall would move into the superconductor, and if it were smaller, the other way.

The magnetic field $H$ is parallel to the walls and continuous, so $\mu_0H=\Bc$ in **both** kinds of layer. With $H_{\rm in}=H_a-NM$ and $\mu_0H_{\rm in}=\Bc$ we get

$$\mu_0M=-\frac{\Bc-B_a}{N},\qquad \langle B\rangle=\Bc-\frac{\Bc-B_a}{N},\qquad x_n=\frac{\langle B\rangle}{\Bc},$$

where $x_n$ is the normal fraction. The magnetisation rises in a straight line, turns at $(1-N)\Bc$, and falls in a straight line to zero at $\Bc$. The area is still $\Bc^2/2\mu_0$.

:::widget demag
:::

:::exercise Magnetisation of any ellipsoid
Write `mag(Ba, Bc, N)` returning $-\mu_0M$ for one value of the applied field: Meissner state, intermediate state, or normal. Treat $N=0$ as the needle.

```python starter
def mag(Ba, Bc, N):
    if Ba >= Bc:
        return 0.0
    return Ba / (1 - N)
```

```python solution
def mag(Ba, Bc, N):
    if Ba >= Bc:
        return 0.0
    if Ba <= (1 - N) * Bc:
        return Ba / (1 - N)
    return (Bc - Ba) / N
```

```python tests
import numpy as np
check_close(mag(0.03, 0.08, 1/3), 0.045, "sphere in the Meissner state")
check_close(mag(0.06, 0.08, 1/3), 0.06, "sphere in the intermediate state")
check_close(mag(0.05, 0.08, 0), 0.05, "needle")
for N in (0.0, 1/3, 0.9):
    B = np.linspace(0, 0.1, 100001); m = np.array([mag(b, 0.08, N) for b in B])
    check_close(np.sum(m) * (B[1] - B[0]), 0.08**2 / 2, f"the area is Bc^2/2 for N = {N:.2f}", tol=1e-6)
```

**Line by line.**

- The order of the tests matters: for $N=0$ the second condition catches everything below $\Bc$, and the division by $N$ is never reached.
- The two straight pieces meet at $(1-N)\Bc$ with the value $\Bc$. So the peak of $-\mu_0M$ equals $\Bc$ for every shape.
- Equal areas for all $N$ show that shape changes the path but not the condensation energy.
:::

## 6.3 The price of a wall

If splitting were free, the layers would become infinitely thin. They don't, because each wall costs energy. In the wall the density of superconducting electrons recovers over the coherence length $\xi$, and the field dies over $\lambda$. For $\xi>\lambda$ there is a strip of width about $\xi-\lambda$ in which the field is already excluded (cost paid) but the condensation energy isn't yet gained. The energy per area is

$$\sigma_{ns}=\frac{\Bc^2}{2\mu_0}\,\delta,\qquad \delta\approx\xi-\lambda\ \text{(roughly)} .$$

For tin $\delta$ is about 250 nm at low temperature. When $\xi$ is smaller than $\lambda$ the energy is negative, and we are in the world of type II. Module 9 does this calculation properly.

:::quiz single
What would happen if the wall between normal and superconducting regions cost no energy?
- [ ] There would be a single wall
- [x] The layers would divide as finely as possible
- [ ] The sample would melt
- [ ] The sample would stay in the Meissner state
> Nothing would then oppose the surface energy, which favours fine layers. Negative wall energy goes further and leads to type II.
:::

## 6.4 How wide are the layers?

Lev Landau found the answer in 1937. Take a plate of thickness $d$ across the field. The period $a$ of the pattern follows from a balance:

- **Walls** want few, wide layers. There are two walls per period, so per area of the plate the cost is $2\sigma_{ns}d/a$.
- **The surface** wants many fine layers. Near the top and bottom the flux lines spread out, which costs field energy and condensation energy in a zone of thickness about $a$. Per area this cost is $2\frac{\Bc^2}{2\mu_0}\,a\,\psi(h)$, with a number $\psi$ that depends only on the reduced field $h=B_a/\Bc$.

Minimise the sum:

$$a=\sqrt{\frac{\delta\,d}{\psi(h)}} .$$

$\psi$ is small, about 0.01 to 0.03 for fields in the middle. For $d=1$ mm and $\delta=250$ nm the period comes out near 0.1 to 0.2 mm, visible to the naked eye with the right decoration. Measuring $a$ gives $\delta$, and this is how the wall energy was first determined.

:::exercise Measure the wall energy
A tin plate of thickness `d` shows a pattern with period `a` at a field with the known value `psi`. Write `wall(a, d, psi, Bc)` returning `(delta, sigma)` in metres and J/m².

```python starter
import numpy as np
MU0 = 4e-7 * np.pi

def wall(a, d, psi, Bc):
    delta = a / np.sqrt(d * psi)
    return delta, delta * Bc**2 / MU0
```

```python solution
import numpy as np
MU0 = 4e-7 * np.pi

def wall(a, d, psi, Bc):
    delta = a**2 * psi / d
    return delta, delta * Bc**2 / (2 * MU0)
```

```python tests
import numpy as np
mu0 = 4e-7 * np.pi
delta, sigma = wall(1.5e-4, 1e-3, 0.011, 0.025)
check_close(delta * 1e9, 247.5, "delta in nm", tol=0.1)
check_close(sigma, delta * 0.025**2 / (2 * mu0), "sigma = delta Bc^2 / 2 mu0")
check_close(wall(3e-4, 4e-3, 0.011, 0.025)[0], delta, "four times the thickness doubles the period")
```

**Line by line.**

- Solve $a^2=\delta d/\psi$ for $\delta$.
- The square-root law $a\propto\sqrt d$ is the same as for domains in ferromagnets and ferroelectrics. It follows from a surface cost growing with $a$ and a volume cost growing with $1/a$.
:::

:::quiz single
A plate becomes nine times thicker. How does the period of the laminar pattern change?
- [x] Three times larger
- [ ] Unchanged
- [ ] Nine times larger
- [ ] Three times smaller
> $a\propto\sqrt{\delta d}$, the geometric mean of a microscopic and a macroscopic length.
:::

## 6.5 What it looks like, and what it does

The patterns were first mapped by moving a tiny bismuth wire, whose resistance depends on the field, across a gap between two half-spheres. Later came fine superconducting or magnetic powder, and today **magneto-optical imaging**: a film with a strong Faraday effect lies on the sample, and a polarising microscope shows the field directly. Real patterns are richer than Landau's layers. They show labyrinths, tubes and trees, and they depend on the way the field was reached.

The state has consequences:

- **Resistance.** For a current along the normal layers the resistance can stay zero as long as superconducting layers connect the ends. Across the layers it is the normal value times $x_n$. A wire across the field shows resistance from $\Bc/2$ on.
- **Supercooling.** On lowering the field the normal state can survive below $\Bc$, because a wall must first be created. The effect is strong in pure aluminium, where $\xi$ is large. The limit is $\Bctwo=\sqrt2\kappa\Bc$ (or $1.7\,\Bctwo$ at a surface), and measuring it is a way to find $\kappa$ of a type I metal.

:::quiz multi
Which statements separate the intermediate state from the mixed state of type II?
- [x] It exists because of the shape of the sample, and an ideal needle has none
- [x] Its normal regions contain many flux quanta
- [ ] It appears only in dirty metals
- [x] The field in the normal regions equals $\Bc$
> The mixed state is a property of the material and exists for every shape. It consists of vortices with one flux quantum each (module 11).
:::

## 6.6 Type I in the laboratory

Lead or tin foils in a perpendicular field are the cheapest demonstration of the whole module: $N\approx1$, so even a millitesla puts them in the intermediate state. The same fact is a nuisance in quantum devices. An aluminium film of 100 nm, however, behaves like type II in a perpendicular field: when $d$ is well below $\xi$, the flux enters as single quanta, because the wide stray field outside dominates (Pearl and Tinkham). Type is a property of the material *and* the thickness.

:::quiz single
A thin aluminium film cooled in the Earth's field (50 µT) sometimes shows extra losses in a quantum circuit. Why?
- [ ] The Earth's field exceeds $\Bc$ of aluminium
- [x] In a perpendicular field a film has $N\approx1$, so flux is trapped during cooling
- [ ] Aluminium is not superconducting in films
- [ ] The Earth's field breaks the pairs
> $\Bc$ is 10 mT, two hundred times more. But with $N\approx1$ the field can't be avoided by the film. Trapped flux moves in microwave fields and dissipates. Magnetic shielding and slots in the film help.
:::

## This module on one page

- For $(1-N)\Bc<B_a<\Bc$ a type I sample splits into layers. In the normal ones $B=\Bc$.
- $-\mu_0M=(\Bc-B_a)/N$. The peak is $\Bc$ and the area is $\Bc^2/2\mu_0$ for every shape.
- Walls cost $\sigma=\delta\,\Bc^2/2\mu_0$ with $\delta\sim\xi-\lambda>0$.
- Domain period $a=\sqrt{\delta d/\psi}$, from the balance of walls and surface.
- Very thin type I films behave like type II in a perpendicular field.

| Common mistake | Better |
|---|---|
| Intermediate = mixed state | Shape effect in type I, vortex state in type II |
| "The field in the normal layers is the applied field" | It is $\Bc$ |
| Reading $\Bc$ from the onset of flux entry | Correct with $1-N$ |

## Challenge questions

**1.** A type I disc has $N=0.95$. Over what range of field is it in the intermediate state, and what fraction is normal at half the critical field?

:::answer
From $0.05\Bc$ to $\Bc$. At $B_a=0.5\Bc$: $x_n=1-(1-0.5)/0.95=0.474$. For $N\to1$ the normal fraction is simply $B_a/\Bc$: all the flux passes through, compressed to $\Bc$.
:::

**2.** Why is the scale of the pattern the *geometric mean* of a microscopic and a macroscopic length?

:::answer
Because the two costs scale as $\delta d/a$ and $a$. Setting them equal gives $a^2\sim\delta d$. Any system with a wall energy and a surface cost proportional to the period behaves this way.
:::

## Plan your project: the best domain width

Build Landau's competition numerically with a simple model for the surface. Normal stripes of width $x_na$ carry $\Bc$ at the plate surface, and outside the field relaxes to the uniform $B_a$. The stray-field energy of a periodic stripe pattern is a Fourier sum. Find the best period as a function of thickness, and test the square-root law.

**Plan before you code.** Outside the plate $\nabla^2\phi=0$. For a surface field $B_z(x)=\sum_mb_m\cos(2\pi mx/a)$ the excess energy per area on one side is $\frac1{4\mu_0}\sum_{m\ge1}b_m^2\,\frac{a}{2\pi m}$. For stripes, $b_m=\frac{2\Bc}{\pi m}\sin(\pi mx_n)$.

:::answer Full solution with line-by-line explanation
```python
import numpy as np
MU0 = 4e-7 * np.pi

def psi(h, M=20000):
    """Stray-field cost per area (both faces) divided by a * Bc^2/(2 mu0), normal fraction h."""
    m = np.arange(1, M + 1)
    b = 2 / (np.pi * m) * np.sin(np.pi * m * h)            # Fourier coefficients in units of Bc
    one_side = 0.25 * np.sum(b**2 / (2 * np.pi * m))       # times a * Bc^2 / mu0
    return 2 * one_side * 2                                # two faces, and unit Bc^2/(2 mu0)

def energy(a, d, delta, h):                                # per area, in units of Bc^2/(2 mu0) * metre
    return 2 * delta * d / a + psi(h) * a

delta = 250e-9
print("  h     psi(h)")
for h in (0.1, 0.3, 0.5, 0.7, 0.9):
    print(f"{h:.1f}   {psi(h):.4f}")
print("thickness   best period (search)   sqrt(2 delta d / psi)")
for d in (1e-4, 1e-3, 1e-2):
    a = np.geomspace(1e-6, 1e-2, 4000)
    best = a[np.argmin([energy(q, d, delta, 0.5) for q in a])] if d == 1e-3 else a[np.argmin(2*delta*d/a + psi(0.5)*a)]
    print(f"{d*1e3:6.1f} mm   {best*1e6:10.1f} um   {np.sqrt(2*delta*d/psi(0.5))*1e6:14.1f} um")
```

The program prints:

```text
  h     psi(h)
0.1   0.0125
0.3   0.0511
0.5   0.0678
0.7   0.0511
0.9   0.0125
thickness   best period (search)   sqrt(2 delta d / psi)
   0.1 mm         27.1 um             27.1 um
   1.0 mm         85.8 um             85.8 um
  10.0 mm        271.4 um            271.5 um
```

**Line by line.**

- Only the Fourier parts with $m\ge1$ count. The average field $B_a$ passes through in any case.
- `psi(h)` is symmetric around $h=0.5$: thin normal stripes and thin superconducting stripes cost the same stray field.
- The search over `a` confirms the analytic minimum and the factor $\sqrt{10}$ for each decade in thickness.
- Our $\psi$ is larger than Landau's, so the period comes out smaller than the measured 0.1 to 0.2 mm. In the model the stripes run straight to the surface with sharp corners. In reality the normal layers widen near the surface, which lowers the cost. Landau's exact solution of that shape gives the small numbers of section 6.4. The scaling laws survive, the prefactor doesn't.
:::

**Going further.** Let the normal stripes open like a trumpet near the surface, with the opening as a second variable, and see how far the cost drops.

## The research frontier

Magneto-optical films of pure lead show that tubes, foams and layers are nearly degenerate, and that the arrangement remembers its history. The same mathematics describes ferrofluids, magnetic garnets and even some patterns in biology. Very clean type I crystals and compounds with $\kappa$ close to $1/\sqrt2$, or with two kinds of electrons, show clusters of vortices with empty regions between them. Whether some of these deserve a type of their own ("type 1.5") is still debated.

**Read next.** Module 7: currents in type I wires, and what happens in very thin samples.

## Ten books, one chapter

:::merge
all: Shape drives a type I sample into a layered mixture in which the normal parts carry the critical field.
rose 6:6.1,6.2,6.3,6.4,6.5 | gives the best physical account, with drawings of the walls and measurements of the resistance.
tinkham 2:6.1,6.2,6.4 | treats the layers of a plate and later explains why thin films differ.
mangin 5:6.1,6.2,6.4 | works out sphere, cylinder and plate.
poole 8:6.1,6.2,6.5,6.6 | is a long chapter with many shapes and with current-induced states.
ketterson 5:6.2,6.4 | derives Landau's result briefly.
degennes 2:6.1,6.2,6.3,6.4 | shows how the wall energy is measured from the pattern.
differ: Definitions of the period and of Landau's function ψ(h) differ by factors of 2 from book to book. Compare results, not formulas.
:::

**Further reading on this topic**

:::books
rose | Chapter 6 | The clearest description
poole | Chapter 8 | Many geometries
degennes | Chapter 2 | The laminar model in a few pages
:::
