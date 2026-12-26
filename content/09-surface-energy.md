---
title: "Why There Are Two Types"
part: Part III · Ginzburg–Landau Theory
focus: ★★★ Core
time: 6 h
summary: The surface energy between normal and superconducting regions, the calculation that separates type I from type II. Setting up the wall at the critical field; the energy as an integral; the two limits; the exact value κ = 1/√2; what a negative wall energy leads to; materials near the border; and how alloying moves a metal across it. Project - solve the wall for every κ and find where its energy changes sign.
tag: If a wall between normal and superconducting metal costs energy, the metal is type I. If it gains energy, type II.
first: 1,2,3,5
---

All of type I and type II behaviour goes back to one question. Put a normal and a superconducting region side by side at the critical field, where both have equal energy. Does the wall between them cost something or not? The answer depends on one number, $\kappa$.

:::start
plain: Oil and water keep their boundary as small as possible, because it costs energy. If a boundary gained energy, the two liquids would mix as finely as they could. Type I superconductors are like oil and water. Type II are the other case.
can: explain the sign of the wall energy in two sentences
can: compute it for any κ
can: predict what happens when impurities are added
words: wall energy, Ginzburg–Landau parameter, type I superconductor, type II superconductor, mixed state, coherence length, penetration depth
:::

## 9.1 The wall

Let the metal be normal far to the left and superconducting far to the right, with $B=\Bc$ in the normal part. In the wall two things change:

- the order parameter rises from 0 to its full value over a distance of about $\xi$,
- the field falls from $\Bc$ to 0 over a distance of about $\lambda$.

Per volume, the condensation gains $\Bc^2/2\mu_0$, and keeping the field out costs the same. Deep inside they balance exactly.

**If $\xi>\lambda$:** there is a strip where the field is already gone (cost paid) but the condensate hasn't recovered (gain missing). The wall energy is about $+(\xi-\lambda)\,\Bc^2/2\mu_0$.

**If $\xi<\lambda$:** there is a strip where the condensate is complete and the field still inside. Gain without cost. The wall energy is negative.

:::widget wall
:::

:::quiz single
In a metal with $\lambda=400$ nm and $\xi=4$ nm, what is the wall energy like?
- [ ] Large and positive, about $400$ nm $\times\Bc^2/2\mu_0$
- [x] Negative, of a size set by $\lambda$
- [ ] Zero, because the two lengths don't matter at $\Bc$
- [ ] Positive but small
> Over about 400 nm the condensate is complete while the field still penetrates. The wall *gains* energy, so walls multiply.
:::

## 9.2 The formula

Write the Gibbs energy of the wall relative to either pure phase and use the first Ginzburg–Landau equation to simplify. With $f=|\psi|/\psi_\infty$ and $b=B/\Bc$:

$$\sigma_{ns}=\frac{\Bc^2}{2\mu_0}\int_{-\infty}^{\infty}\Big[(1-b)^2-f^4\Big]\mathrm dx .$$

The bracket is zero on both sides: $b=1,f=0$ on the left, and $b=0,f=1$ on the right. Its integral is the length $\delta$ introduced in module 6.

:::exercise The wall energy from given profiles
Write `delta(x, f, b)` that integrates $(1-b)^2-f^4$ with the trapezoid rule. Then use trial profiles to see the sign.

```python starter
import numpy as np

def delta(x, f, b):
    y = (1 - b) - f**2
    return np.sum((y[1:] + y[:-1]) / 2 * np.diff(x))
```

```python solution
import numpy as np

def delta(x, f, b):
    y = (1 - b) ** 2 - f**4
    return np.sum((y[1:] + y[:-1]) / 2 * np.diff(x))
```

```python tests
import numpy as np
x = np.linspace(-20, 60, 160001)
step = np.where(x < 0, 1.0, 0.0)
rise = np.where(x < 0, 0.0, np.tanh(np.maximum(x, 0) / np.sqrt(2)))
check_close(delta(x, rise, step), 4 * np.sqrt(2) / 3, "xi = 1, lambda = 0: delta = 4 sqrt2 / 3 = 1.886 xi", tol=1e-3)
decay = np.where(x < 0, 1.0, np.exp(-np.maximum(x, 0)))
check_close(delta(x, 1 - step, decay), -1.5, "lambda = 1, xi = 0: delta = -3/2 (trial profile)", tol=1e-3)
```

**Line by line.**

- The first test is the extreme type I limit: field gone at once, $\psi$ recovering as $\tanh$. $\int_0^\infty(1-\tanh^4u)\,\mathrm du=4/3$, times $\sqrt2\xi$.
- The second is a rough type II limit with London's exponential. The true minimum there is $-\frac83(\sqrt2-1)\lambda=-1.104\,\lambda$. (A fixed $f=1$ next to a normal region at $\Bc$ isn't a solution, so its number is only a guide.)
:::

:::quiz single
Deep in the superconductor $f=1$ and $b=0$. What does this region contribute to the wall energy?
- [ ] $\Bc^2/2\mu_0$ per volume
- [ ] It diverges
- [ ] $-\Bc^2/2\mu_0$ per volume
- [x] Nothing
> $(1-0)^2-1^4=0$. At $\Bc$ the two pure phases have equal energy, so only the wall counts.
:::

## 9.3 The border

The two limits have opposite signs, so somewhere in between the energy vanishes. It does so exactly at

$$\kappa=\frac1{\sqrt2}.$$

A neat proof uses the fact that at this value the two second-order equations can be replaced by two first-order ones,

$$b=1-f^2,\qquad \sqrt2\,\xi f'=\text{(vector potential in units)}\cdot f .$$

The first of them makes the bracket $(1-b)^2-f^4$ zero *at every point*, not only on average. At this special value vortices also don't attract or repel each other at all, a fact later used in particle physics and mathematics (Bogomol'nyi).

Notice how two unrelated arguments agree: the wall energy changes sign at the same $\kappa$ at which $\Bctwo=\sqrt2\kappa\Bc$ passes $\Bc$.

:::quiz multi
At exactly $\kappa=1/\sqrt2$, in Ginzburg–Landau theory,
- [x] the wall energy is zero
- [x] $\Bcone=\Bc=\Bctwo$
- [x] vortices don't interact with each other
- [ ] superconductivity is destroyed
> All three critical fields meet at this point. Real materials near the border show corrections beyond the theory, see 9.5.
:::

## 9.4 What a negative energy does

If walls gain energy, a type II metal will make as much wall as it can. What stops the division? Flux comes in quanta of $\Phi_0=h/2e$ (module 10). The finest division is one quantum per normal thread. This gives the **vortex**: a normal core of radius about $\xi$ with a field that spreads over $\lambda$ around it.

And if the gain is there, flux will enter already *below* $\Bc$, at $\Bcone<\Bc$, and superconductivity will survive *above* $\Bc$, up to $\Bctwo$. Alexei Abrikosov worked this out in 1953 to 1957. His adviser Landau didn't believe it at first. The word "type II" for this behaviour is his.

| | type I, $\kappa<1/\sqrt2$ | type II, $\kappa>1/\sqrt2$ |
|---|---|---|
| Wall energy | positive | negative |
| Flux inside | large normal regions, only through shape | single quanta, always above $\Bcone$ |
| Order of transition in a field | first | second at $\Bcone$ and $\Bctwo$ |
| $\Bctwo$ | below $\Bc$, limit of supercooling | above $\Bc$ |

:::quiz single
Why does the division of flux in a type II superconductor stop at single quanta?
- [ ] The wall energy becomes positive
- [ ] The field is too weak
- [x] The phase of $\psi$ must close on itself, so smaller amounts of flux aren't allowed
- [ ] The sample is too small
> Around each normal thread the phase turns by a whole multiple of $2\pi$. One turn is the least.
:::

## 9.5 Crossing the border

$\kappa$ grows with impurities (module 4). Lead with a few per cent of indium or thallium crosses from type I to type II, and this was how Shubnikov in Kharkov saw type II behaviour in 1937, twenty years before it was understood.

Near the border pure Ginzburg–Landau theory isn't enough below $\Tc$. In clean niobium vortices attract each other at long distance and repel at short distance. The magnetisation then *jumps* at $\Bcone$, and in a real shape one sees islands of vortex lattice next to flux-free areas: the **intermediate mixed state**, or type II/1. Metals with two groups of electrons, such as MgB₂, can also have two coherence lengths on either side of $\lambda$.

:::exercise How much alloying is needed?
For a metal with $\lambda_L$, $\xi_0$ use $\kappa=0.96\,\lambda_L/\xi_0+0.715\,\lambda_L/\ell$. Write `mean_free_path(lamL, xi0)` returning the mean free path at which the metal turns type II, or `np.inf` if it's type II already when pure.

```python starter
import numpy as np

def mean_free_path(lamL, xi0):
    return 0.715 * lamL * np.sqrt(2)
```

```python solution
import numpy as np

def mean_free_path(lamL, xi0):
    missing = 1 / np.sqrt(2) - 0.96 * lamL / xi0
    if missing <= 0:
        return np.inf
    return 0.715 * lamL / missing
```

```python tests
import numpy as np
check_close(mean_free_path(34, 230), 43.0, "tin needs about 43 nm", tol=0.1)
check_close(mean_free_path(37, 83), 94.8, "lead needs about 95 nm", tol=0.6)
check(np.isinf(mean_free_path(39, 38)), "niobium is type II even when pure")
check(mean_free_path(16, 1600) < 17, "aluminium needs a very short mean free path")
```

**Line by line.**

- `missing` is the part of $\kappa=0.707$ that the clean metal lacks.
- For lead a mean free path of 95 nm is reached with about one or two per cent of indium. Aluminium films in quantum circuits are often granular with $\ell$ of only a few nanometres to tens of nanometres, so many of them are type II.
:::

## This module on one page

- $\sigma_{ns}=\frac{\Bc^2}{2\mu_0}\int[(1-b)^2-f^4]\,\mathrm dx$.
- $\xi\gg\lambda$: $\delta\to1.89\,\xi$. $\lambda\gg\xi$: $\delta\to-1.10\,\lambda$. Zero at $\kappa=1/\sqrt2$.
- Negative wall energy divides the flux down to single quanta.
- Impurities raise $\kappa$. Elements are mostly type I, alloys and compounds type II.

| Common mistake | Better |
|---|---|
| "Type II because $\lambda>\xi$" | The exact border is $\lambda>\xi/\sqrt2$ |
| "Type II is a different mechanism" | The pairing can be the same. Only a ratio of lengths differs |

## Challenge questions

**1.** Explain why the vortex core has a radius of about $\xi$ and not smaller.

:::answer
$\psi$ can't change faster than over $\xi$ without a large gradient energy. A smaller core would save condensation energy proportional to its area but pay $(\nabla f)^2$ of order $1/r^2$ over an area $r^2$, a constant, while the circling current around a smaller core costs more. The balance settles near $\xi$.
:::

**2.** Two samples of the same alloy have the same $\Tc$. One is type I, one type II. Is that possible?

:::answer
Yes. Non-magnetic disorder changes the mean free path and hence $\kappa$ but hardly $\Tc$ (Anderson's theorem, module 21). Cold working or a different heat treatment is enough near the border.
:::

## Plan your project: the energy of the wall for every κ

Solve the two Ginzburg–Landau equations for the wall and compute $\delta/\lambda$ as a function of $\kappa$. Find where it crosses zero, and check both limits.

**Plan before you code.** Use the Newton method of module 8 on $-L<x<L$ in units of $\lambda$, with $f(-L)=0$, $f(L)=1$, $A(L)=0$. The place of the wall isn't fixed by the equations. Fixing the value $A(-L)=-L/\sqrt2$ settles it near the middle. We never tell the program that $B=\Bc$ on the normal side: that must come out, and is a test. Each unknown touches only its neighbours, so a banded solver makes every step fast.

:::answer Full solution with line-by-line explanation
```python
import numpy as np
from scipy.linalg import solve_banded

def wall(kappa, n=1201):
    L = 8 * max(1.0, 1 / kappa)
    x = np.linspace(-L, L, n); h = x[1] - x[0]
    w = max(1.0, 0.25 / kappa)
    f = np.sqrt(1 / (1 + np.exp(-x / w)))                    # smooth guess with b = 1 - f^2
    A = -w * np.logaddexp(0, -x / w) / np.sqrt(2)
    k2, i = 1 / (kappa * h) ** 2, np.arange(1, n - 1)
    for it in range(500):
        F, ab = np.zeros(2 * n), np.zeros((5, 2 * n))        # unknowns in the order f0, A0, f1, A1, ...
        def put(row, col, val):
            ab[2 + row - col, col] = val                     # banded storage, two diagonals on each side
        F[2*i] = k2 * (f[i+1] - 2*f[i] + f[i-1]) - (A[i]**2 - 1)*f[i] - f[i]**3
        put(2*i, 2*i+2, k2); put(2*i, 2*i-2, k2)
        put(2*i, 2*i, -2*k2 - (A[i]**2 - 1) - 3*f[i]**2); put(2*i, 2*i+1, -2*A[i]*f[i])
        F[2*i+1] = (A[i+1] - 2*A[i] + A[i-1]) / h**2 - f[i]**2 * A[i]
        put(2*i+1, 2*i+3, 1/h**2); put(2*i+1, 2*i-1, 1/h**2)
        put(2*i+1, 2*i+1, -2/h**2 - f[i]**2); put(2*i+1, 2*i, -2*f[i]*A[i])
        F[0], F[1] = f[0], A[0] + L / np.sqrt(2)             # left: f = 0, and A fixed (this places the wall)
        F[2*n-2], F[2*n-1] = f[-1] - 1, A[-1]                # right: f = 1, A = 0
        for r in (0, 1, 2*n-2, 2*n-1):
            put(r, r, 1.0)
        s = solve_banded((2, 2), ab, -F)
        damp = min(1.0, 0.2 / np.max(abs(s)))
        f, A = f + damp * s[::2], A + damp * s[1::2]
        if np.max(abs(s)) < 1e-9:
            break
    b = np.gradient(A, x, edge_order=2) * np.sqrt(2)
    y = (1 - b)**2 - f**4
    return np.sum((y[1:] + y[:-1]) / 2) * h, b[0]

print("kappa    delta/lambda   delta/xi   field on the left / Bc   type")
for k in (0.1, 0.2, 0.4, 0.6, 0.7071, 0.8, 1.0, 2.0, 5.0, 20.0):
    d, b0 = wall(k)
    print(f"{k:6.3f}   {d:10.4f}   {d*k:9.4f}   {b0:14.5f}              {'border' if abs(d) < 2e-3 else 'I' if d > 0 else 'II'}")

lo, hi = 0.5, 1.0
for _ in range(14):                                          # bisection for the zero
    mid = (lo + hi) / 2
    lo, hi = (mid, hi) if wall(mid)[0] > 0 else (lo, mid)
print(f"zero at kappa = {(lo+hi)/2:.4f}   (1/sqrt 2 = {1/np.sqrt(2):.4f})")
```

The program prints:

```text
kappa    delta/lambda   delta/xi   field on the left / Bc   type
 0.100      12.2679      1.2268          1.00000              I
 0.200       4.7106      0.9421          1.00000              I
 0.400       1.2950      0.5180          1.00000              I
 0.600       0.2835      0.1701          1.00000              I
 0.707      -0.0000     -0.0000          1.00000              border
 0.800      -0.1769     -0.1415          1.00000              II
 1.000      -0.4317     -0.4317          1.00000              II
 2.000      -0.8681     -1.7362          1.00000              II
 5.000      -1.0508     -5.2541          1.00000              II
20.000      -1.0997    -21.9931          1.00000              II
zero at kappa = 0.7071   (1/sqrt 2 = 0.7071)
```

**Line by line.**

- The two unknowns of each point are stored next to each other. Then the matrix has only two diagonals on each side of the main one, and `solve_banded` needs time proportional to $n$.
- `damp` limits each Newton step, because a full step from a rough guess can overshoot.
- The fourth column shows the field that the program finds deep in the normal region: exactly $\Bc$. No other field allows a wall at rest.
- For small $\kappa$ the column $\delta/\xi$ approaches $1.89$, the pure $\tanh$ limit, slowly (the correction is of order $\sqrt\kappa$). For large $\kappa$, $\delta/\lambda$ approaches $-1.10$.
- The zero agrees with $1/\sqrt2$ within the error of the grid.
:::

**Going further.** Plot the integrand $(1-b)^2-f^4$ at the border and see that it vanishes everywhere.

## The research frontier

At the special value of $\kappa$ infinitely many arrangements of vortices have the same energy. Small effects then decide, and experiments with neutrons on niobium see stripes, clusters and giant vortices. The labels type II/1, type 1.5 and "inter-type" superconductivity describe this region, and which of them is a separate class is still argued over.

**Read next.** Module 10: why flux comes in quanta.

## Ten books, one chapter

:::merge
all: Positive wall energy for small κ, negative for large κ, and the border at 1/√2.
tinkham 4:9.1,9.2,9.3,9.4 | sets up the integral and shows both limits. The exact zero is an exercise for the reader.
rose 6:9.1; 12:9.1,9.4 | explains everything with drawings of the two profiles.
ketterson 6:9.1,9.2,9.3 | is a short chapter on just this calculation.
degennes 2:9.1; 6:9.2,9.3 | uses the wall energy as the definition of the two kinds.
mangin 5:9.1; 6:9.4 | links the wall to the domains and then to vortices.
poole 6:9.2,9.3; 9:9.4 | tabulates κ for many materials.
fossheim 6:9.4 | states the classification.
annett 4:9.4 | goes straight from the energy argument to vortices.
differ: Some books define κ by the ratio of lengths, others by the ratio of critical fields (κ₁, κ₂, κ₃). They agree at Tc and separate below it.
:::

**Further reading on this topic**

:::books
tinkham | Chapter 4, section on the domain-wall energy | The calculation in brief
rose | Chapters 6 and 12 | The picture behind it
brandt | Sections on the lattice at low κ | What happens near the border
:::
