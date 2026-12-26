---
title: "Pinning and the Critical State"
part: Part IV · Type II Superconductors
focus: ★★★ Core
time: 8 h
summary: How a type II superconductor carries current without loss. The force of a current on vortices; why a perfect crystal is useless for magnets; what pins a vortex; summation and collective pinning; Bean's critical state; magnetisation loops and how to read a critical current from them; field-dependent critical currents and scaling of the pinning force; alternating-current losses and why wires have fine filaments; trapped fields and levitation. Project - a critical-state simulator for any field history.
tag: Defects hold the vortices in place. Without them a type II superconductor in a field has resistance.
first: 1,2,3,4
---

A perfect type II crystal in the mixed state can't carry any current without a voltage. The first push moves the vortices, and moving vortices cost energy. Useful superconductors are full of defects, put there on purpose. The best magnet wires are the dirtiest ones.

:::start
plain: Vortices in a clean crystal slide like pucks on ice. Defects are like patches of sand: a puck stops there. The current pushes, the sand holds. The critical current is the push at which the pucks begin to slide.
can: explain what sets the critical current of a type II wire
can: calculate field profiles and hysteresis loops with Bean's model
can: read a critical current from a magnetisation measurement
words: flux pinning, pinning force, Lorentz force, critical state, critical current density, hysteresis, Bean model, trapped flux
:::

## 14.1 The push and the hold

A transport current $J$ pushes on every vortex, and on the lattice as a whole with the force per volume

$$\mathbf F_L=\mathbf J\times\mathbf B .$$

If the lattice moves with velocity $\mathbf v$, it produces the electric field $\mathbf E=\mathbf B\times\mathbf v$. With $E$ parallel to $J$ there is a voltage and heat (module 15). To stop this, something must hold the vortices with a force $F_p$ per volume. The **critical current density** is reached when push equals hold:

$$J_cB=F_p .$$

So $J_c$ isn't a property of the pure material like $\Bctwo$. It depends on what a metallurgist has done to the wire. The upper bound is the depairing current of module 7. Good wires reach a few to twenty per cent of it.

:::quiz single
NbTi wire is drawn and heat-treated many times during production. What for?
- [ ] To raise $\Tc$
- [ ] To make it type II
- [x] To create a dense pattern of fine normal regions that pin vortices
- [ ] To remove all defects
> The treatment makes α-Ti ribbons a few nanometres thick at distances similar to the vortex spacing at 5 T. $\Tc$ and $\Bctwo$ hardly change, and $J_c$ rises by a factor of a hundred.
:::

## 14.2 What pins a vortex

A vortex core costs condensation energy, $\frac{\Bc^2}{2\mu_0}\pi\xi^2$ per length. If the core passes through a place that is already normal, this cost is saved. So the best pin is a hole or a non-superconducting particle about $2\xi$ in diameter. The largest force per length of a perfect line pin is of the order of

$$f_p\approx\frac{\Bc^2}{2\mu_0}\,\pi\xi ,$$

and inserting it in $J_c=f_p/\Phi_0$ gives, up to factors of order one, the depairing current. Common pins: grain boundaries (Nb₃Sn), precipitates (NbTi), columns of BaZrO₃ in YBCO films, tracks of heavy ions, and also the surface.

**Adding many pins.** A rigid lattice on random weak pins isn't held at all: the pushes cancel. The lattice must bend to use them. Larkin and Ovchinnikov showed that it breaks up into correlated regions with volume $V_c$, each held by the random sum of its pins, so that $J_cB=\sqrt{W/V_c}$. This is **collective pinning**, and it explains why weak disorder gives a small but finite $J_c$.

:::quiz single
What is the best diameter for a pinning centre?
- [ ] One atom
- [x] About twice the coherence length
- [ ] As large as possible
- [ ] About the penetration depth
> A core saves its condensation energy if it fits in the hole. Larger holes waste superconducting material, and smaller ones save only a part.
:::

## 14.3 Bean's critical state

How does flux enter a pinned superconductor? Charles Bean gave a simple answer in 1962: wherever a current flows, it flows with the full density $J_c$. Ampère's law for a slab then reads

$$\left|\frac{\mathrm dB}{\mathrm dx}\right|=\mu_0J_c\quad\text{or}\quad0 .$$

The field profile looks like a **sand pile**: its slope is always the critical one. When the outer field rises, a front moves in from both faces to the depth $B_a/\mu_0J_c$. The centre of a slab with thickness $2a$ is reached at the **full-penetration field** $B_p=\mu_0J_ca$. When the field is lowered, new slopes of the opposite sign grow from the surface, and the inside keeps its flux. The state depends on history: there is **hysteresis**.

:::widget bean
:::

At high field the magnetisation of the rising and falling branch is $\mp\frac12J_ca$. So the width of the loop gives the critical current with no wires attached:

$$J_c=\frac{\Delta M}{a}\quad(\text{slab, thickness }2a).$$

For a rectangular bar with sides $2a\le2b$ across the field, the corner effects give

$$J_c=\frac{\Delta M}{a\left(1-\frac{a}{3b}\right)} .$$

:::exercise Critical current from a loop
`m` is the difference of the magnetic moments (up minus down, in A m²) of a rectangular crystal with sides `w1`, `w2` and thickness `t` in metres, field along `t`. Write `jc_bean(m, w1, w2, t)` in A/m².

```python starter
def jc_bean(m, w1, w2, t):
    a = w1 / 2
    return m / (w1 * w2 * t) / a
```

```python solution
def jc_bean(m, w1, w2, t):
    a, b = min(w1, w2) / 2, max(w1, w2) / 2
    dM = m / (w1 * w2 * t)
    return dM / (a * (1 - a / (3 * b)))
```

```python tests
V = 2e-3 * 1e-3 * 0.1e-3
jc, a, b = 1e9, 0.5e-3, 1e-3
check_close(jc_bean(jc * a * (1 - a / (3 * b)) * V, 2e-3, 1e-3, 0.1e-3) / jc, 1, "a 2 x 1 mm crystal")
check_close(jc_bean(1e-5, 1e-3, 2e-3, 1e-4), jc_bean(1e-5, 2e-3, 1e-3, 1e-4), "the order of the sides doesn't matter")
check_close(jc_bean(2e-6, 1e-3, 1e-3, 1e-4) / 1e6, 2e-6 / 1e-10 / (0.5e-3 * 2 / 3) / 1e6, "square crystal: factor 2/3")
```

**Line by line.**

- `a` must be half of the *shorter* side, since flux enters over the shortest way.
- $\Delta M=J_ca(1-a/3b)$ comes from the magnetic moment of a sand-pile roof with sloping ends.
- Two hidden assumptions: the current is the same in all directions, and it flows around the whole crystal. If the sample consists of separate grains, the length to use is the grain size.
:::

:::quiz single
In Bean's model the applied field is raised far above full penetration and then lowered a little. Where does the current reverse first?
- [ ] In the centre
- [ ] Nowhere
- [x] At the surface
- [ ] Everywhere at once
> Changes always enter from outside. The inside keeps its old slope until the new front arrives.
:::

## 14.4 Field dependence

$J_c$ falls with field. Popular laws are Kim's $J_c=J_0/(1+B/B_0)$ and an exponential. For wires one writes the pinning force in scaled form,

$$F_p=J_cB=C\,\Bctwo^{\,n}\;b^p(1-b)^q,\qquad b=\frac B{\Bctwo(T)} .$$

The point of this **scaling law** (Fietz and Webb, Kramer, Ekin) is that data at all temperatures and strains collapse on one curve. $p=\frac12,\ q=2$ belongs to pinning at grain boundaries and fits Nb₃Sn. $p\approx q\approx1$ describes NbTi roughly. The maximum of $b^p(1-b)^q$ is at $b=p/(p+q)$: 0.2 for Nb₃Sn, 0.5 for NbTi.

:::exercise Fit a pinning curve
Kramer's plot: for $p=\frac12,q=2$ the quantity $J_c^{1/2}B^{1/4}$ is a straight line in $B$ that reaches zero at $\Bctwo$. Write `kramer(B, Jc)` returning the extrapolated $\Bctwo$.

```python starter
import numpy as np

def kramer(B, Jc):
    s, c = np.polyfit(B, Jc, 1)
    return -c / s
```

```python solution
import numpy as np

def kramer(B, Jc):
    y = np.sqrt(Jc) * B**0.25
    s, c = np.polyfit(B, y, 1)
    return -c / s
```

```python tests
import numpy as np
B = np.linspace(6, 14, 9)
Jc = 4e10 * (B / 24) ** 0.5 * (1 - B / 24) ** 2 / B
check_close(kramer(B, Jc), 24, "a perfect Kramer material", tol=1e-6)
check_close(kramer(B, Jc * 7), 24, "the size of Jc doesn't matter", tol=1e-6)
```

**Line by line.**

- $J_cB\propto b^{1/2}(1-b)^2$ means $\sqrt{J_c}\,B^{1/4}\propto1-b$.
- The extrapolated field is really the irreversibility field, where bulk pinning ends, slightly below the true $\Bctwo$.
:::

## 14.5 Losses in changing fields

Each cycle of the outer field drives flux through the sand, and the area of the loop turns into heat. For a slab with thickness $2a$ and field amplitude $B_m$, per volume and cycle:

$$Q=\frac{2B_m^3}{3\mu_0B_p}\quad(B_m<B_p),\qquad Q=\frac{2B_mB_p}{\mu_0}\left(1-\frac{2B_p}{3B_m}\right)\quad(B_m>B_p).$$

At large amplitude $Q\approx2B_mJ_ca$. The loss is proportional to the **thickness** $a$. This is why wires consist of thousands of filaments, a few micrometres thick, in a copper matrix. The wire is also **twisted**: otherwise the filaments couple through the copper and act as one thick one. Thin filaments also prevent **flux jumps**, avalanches in which moving flux warms the material, lowers $J_c$ and lets in more flux.

:::quiz multi
Why are magnet wires made of thousands of twisted thin filaments in copper?
- [x] Losses in changing fields are proportional to the filament thickness
- [x] Thin filaments prevent flux jumps
- [x] The copper carries the current for a moment if a spot turns normal
- [ ] Thin filaments raise $\Tc$
> The first two follow from the critical state, the third is protection against quenches (module 30).
:::

## 14.6 Trapped fields and stable levitation

Lower the outer field to zero, and the sand pile stays: the sample is now a magnet. For a slab the trapped field in the middle is up to $B_p$. Bulk YBCO discs a few centimetres wide have held more than 17 T at about 26 to 29 K, far beyond any iron-based magnet.

Pinning also explains why a magnet floats *stably* over a cuprate disc cooled in its field, can be tilted, and even hangs below: any movement would have to drag vortices across pins. In the Meissner state of module 2 there is only repulsion.

:::quiz single
You want a magnet to hang below a superconductor without touching it. What do you need?
- [ ] A type I superconductor cooled without a field
- [x] A type II superconductor with strong pinning, cooled with the magnet close by
- [ ] Any superconductor below $\Bcone$
- [ ] A superconductor without defects
> The field of the nearby magnet is frozen in as pinned vortices. They hold the magnet at its place, against both approach and retreat.
:::

## This module on one page

- Force on the lattice: $\mathbf J\times\mathbf B$. Critical current: $J_cB=F_p$.
- Good pins have the size of the core, $2\xi$, and are as dense as the vortices.
- Bean: $|\mathrm dB/\mathrm dx|=\mu_0J_c$. Full penetration at $\mu_0J_ca$.
- $J_c=\Delta M/[a(1-a/3b)]$ from the loop.
- Loss per cycle $\approx2B_mJ_ca$: make filaments thin and twist them.

| Common mistake | Better |
|---|---|
| "Higher $\Bctwo$ means higher $J_c$" | $J_c$ is about defects |
| Using Bean's formula at fields below $2B_p$ | The loop isn't fully developed there |
| Taking the crystal size when grains are decoupled | Use the size of the current loops |

## Challenge questions

**1.** Derive the loss formula for $B_m<B_p$.

:::answer
The front reaches $x_p=B_m/\mu_0J_c$. Over half a cycle the field at depth $x$ changes by $2(B_m-\mu_0J_cx)$ and the flux that crosses depth $x$ is $\int_x^{x_p}2(B_m-\mu_0J_cx')\,\mathrm dx'=(B_m-\mu_0J_cx)^2/\mu_0J_c$. The work per area is $J_c$ times this, integrated: $\int_0^{x_p}\frac{(B_m-\mu_0J_cx)^2}{\mu_0}\mathrm dx=\frac{B_m^3}{3\mu_0^2J_c}$. Two half-cycles, two faces, divided by the thickness $2a$: $\frac{2B_m^3}{3\mu_0^2J_ca}=\frac{2B_m^3}{3\mu_0B_p}$.
:::

**2.** Why doesn't $J_c$ keep growing when more and more pins are added?

:::answer
Pins are normal regions. Beyond some density they take away superconducting cross-section, lower the average $\Tc$ and $\Bctwo$, and vortices can hop between neighbouring pins with little effort. In coated YBCO the best films contain a few to about ten per cent of foreign particles by volume.
:::

## Plan your project: a critical-state simulator

Write a program that follows $B(x)$ in a slab for any field history and any law $J_c(B)$. Test it against Bean's loops and losses, then use Kim's law.

**Plan before you code.** When the surface field changes to $h$, the new profile starts at $h$ on both faces and follows the critical slope inward until it meets the old profile. Integrate the slope step by step from the surface.

:::answer Full solution with line-by-line explanation
```python
import numpy as np

class Slab:
    """Half slab 0 <= x <= 1 (surface at 0). Fields in units of mu0 Jc(0) a."""
    def __init__(self, jc, n=2001):
        self.jc, self.x = jc, np.linspace(0, 1, n)
        self.B = np.zeros(n)

    def apply(self, h):
        dx, old = self.x[1], self.B
        s = -1.0 if h > old[0] else 1.0            # field rising: B falls inward
        new, b = old.copy(), h
        for i in range(len(new)):
            if (s < 0 and b <= old[i]) or (s > 0 and b >= old[i]):
                break                              # met the old profile: nothing changes deeper inside
            new[i] = b
            b += s * self.jc(b) * dx
        self.B = new

    def mean(self):
        return np.sum(self.B[1:] + self.B[:-1]) / 2 * self.x[1]

def loop(jc, bm, steps=200):
    s = Slab(jc); H, M = [], []
    up = np.linspace(0, bm, steps)
    for h in np.concatenate([up, up[::-1][1:], -up[1:], -up[::-1][1:], up[1:]]):
        s.apply(h); H.append(h); M.append(s.mean() - h)
    H, M = np.array(H), np.array(M)
    k = steps - 1                                  # closed part: from +bm down to -bm and back to +bm
    h, m = H[k:], M[k:]
    return H, M, abs(np.sum((m[1:] + m[:-1]) / 2 * np.diff(h)))

bean = lambda b: 1.0
print("Bean:  Bm/Bp   loss (simulated)   loss (formula)")
for bm in (0.3, 0.8, 1.5, 3.0):
    exact = 2 * bm**3 / 3 if bm < 1 else 2 * bm * (1 - 2 / (3 * bm))
    print(f"      {bm:5.1f}   {loop(bean, bm)[2]:12.4f}   {exact:16.4f}")

kim = lambda b: 1 / (1 + abs(b) / 0.5)
H, M, Q = loop(kim, 3.0)
def width(target):                                 # loop width between the branches at a given field
    k = 199
    down, up = slice(k, 3 * k + 1), slice(3 * k, None)
    return np.interp(target, H[down][::-1], M[down][::-1]) - np.interp(target, H[up], M[up])
print("Kim:   field   Jc from the loop width   true Jc there")
for b in (0.25, 0.5, 1.0, 2.0):
    print(f"      {b:5.2f}   {width(b):14.3f}   {kim(b):18.3f}")
s = Slab(bean); s.apply(5.0); s.apply(0.0)
print("trapped field in the middle after a strong magnet:", round(s.B[-1], 3), "Bp")
```

The program prints:

```text
Bean:  Bm/Bp   loss (simulated)   loss (formula)
        0.3         0.0180             0.0180
        0.8         0.3413             0.3413
        1.5         1.6667             1.6667
        3.0         4.6666             4.6667
Kim:   field   Jc from the loop width   true Jc there
       0.25            0.657                0.667
       0.50            0.538                0.500
       1.00            0.338                0.333
       2.00            0.200                0.200
trapped field in the middle after a strong magnet: 1.0 Bp
```

**Line by line.**

- `apply` walks inward from the surface with the critical slope and stops at the old profile. This one rule holds all of the memory.
- The loss is the area of the loop after the first (virgin) part.
- With Bean's law the simulation reproduces both formulas.
- With Kim's law the width of the loop follows the local $J_c$ to a few per cent at high field and to about 8 % at $B=0.5$, where $B$ inside the sample differs a lot from the applied field. This is the usual error of magnetic $J_c$ values near zero field.
- The trapped field is $B_p$ for any magnet stronger than $2B_p$.
:::

**Going further.** Replace the sharp critical state by the power law $E=E_c(J/J_c)^n$ and solve the diffusion equation for $B$. How does the loop depend on the sweep rate?

## The research frontier

Artificial pins in YBCO tapes, mainly nanorods of BaZrO₃ and BaHfO₃, have raised the current at 20 K and 20 T to levels that make compact fusion magnets possible. Simulations now search for the best mixture of pins with genetic algorithms. Up to about 30 % of the depairing current has been reached.

**Read next.** Module 15: what happens when the vortices do move.

## Ten books, one chapter

:::merge
all: Defects hold the vortex lattice, and the critical state describes the field inside with one rule for the slope.
tinkham 5:14.1,14.2,14.3; 9:14.2 | derives the critical state after flux flow and returns to weak pinning for the cuprates.
rose 13:14.1,14.2,14.3,14.4 | explains with great care why pinning, not the material, gives the critical current.
mangin 7:14.3,14.4,14.5 | has a long chapter on critical-state models in many geometries.
poole 10:14.3,14.4,14.5,14.6 | is the most complete on hysteresis, with Bean's and other models.
degennes 3:14.1,14.3 | introduces the sand-pile picture in a page.
ketterson 20:14.1,14.2 | treats pinning and motion together, with collective pinning.
fossheim 8:14.2,14.3; 12:14.5 | covers collective pinning and connects losses to wire design.
combescot 6:14.1 | discusses pinning as the key to applications.
differ: Factors of 2 in the slab formulas. Some books call the full thickness d or 2a, others use a for the whole. Check which before you quote a critical current.
:::

**Further reading on this topic**

:::books
mangin | Chapter 7 | Critical-state profiles for many shapes
poole | Chapter 10 | Hysteresis loops and their analysis
wilson | Chapters on hysteresis and flux jumping | From the critical state to a stable wire
:::
