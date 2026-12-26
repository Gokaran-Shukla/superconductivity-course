---
title: "Critical Currents and Small Specimens"
part: Part II · Type I Superconductors
focus: ★★☆ Important
time: 6 h
summary: How much current a type I superconductor can carry, and how size changes everything. Silsbee's rule and the critical current of a wire; the state above the critical current; wires in an applied field; thin films in a parallel field and why their critical field is much higher; the depairing current; perpendicular fields and thin strips; heating and propagation of a normal zone. Project - the critical field of a film as a function of thickness, by minimising the Gibbs energy.
tag: A thick type I wire carries surprisingly little current. A thin film survives surprisingly large fields.
first: 1,2,3
---

Kamerlingh Onnes dreamed of a 10-tesla magnet wound from lead wire. He tried it in 1913 and failed: the wire turned normal at a few hundredths of a tesla. Francis Silsbee explained why in 1916. The field of the current itself destroys the superconductivity.

:::start
plain: A current makes a magnetic field around itself. Push the current high enough, and its own field reaches the critical value at the surface of the wire. Then the resistance is back.
can: calculate the critical current of a type I wire
can: explain why a film can survive in a field many times above the bulk value
can: estimate the highest current density any superconductor can carry
words: Silsbee rule, critical current, depairing current, thin film, Pearl length, quench, normal zone
:::

## 7.1 Silsbee's rule

A wire of radius $a$ with current $I$ has the field $\mu_0I/2\pi a$ at its surface. The limit is reached when this equals $\Bc$:

$$I_c=\frac{2\pi a\,\Bc}{\mu_0}.$$

A lead wire 1 mm thick ($a=0.5$ mm) at 4.2 K, where $\Bc\approx53$ mT, carries at most 133 A. The critical current grows with the **radius**, not the cross-section, because the current uses only the skin. Doubling the thickness doubles the current and quadruples the lead.

At the limit the current density in the skin is $J_c=\Bc/\mu_0\lambda$, about $10^{12}$ A/m², an intrinsic limit of the material. The average over the whole wire is a thousand or more times smaller.

:::widget silsbee
:::

:::exercise Wire in a field
A type I wire lies across an applied field $B_a$. At the surface the largest total field is $2B_a+\mu_0I/2\pi a$ (factor 2 from the demagnetising effect, $N=1/2$). Write `silsbee(a, Bc, Ba)` for the critical current. It must not be negative.

```python starter
import numpy as np
MU0 = 4e-7 * np.pi

def silsbee(a, Bc, Ba=0.0):
    return np.pi * a**2 * Bc / MU0
```

```python solution
import numpy as np
MU0 = 4e-7 * np.pi

def silsbee(a, Bc, Ba=0.0):
    return max(0.0, 2 * np.pi * a * (Bc - 2 * Ba) / MU0)
```

```python tests
import numpy as np
check_close(silsbee(0.5e-3, 0.053), 132.5, "1 mm lead wire at 4.2 K", tol=1e-6)
check_close(silsbee(1e-3, 0.053) / silsbee(0.5e-3, 0.053), 2, "twice the radius, twice the current")
check_close(silsbee(0.5e-3, 0.053, 0.01325), 66.25, "an applied field of Bc/4 halves it", tol=1e-6)
check(silsbee(0.5e-3, 0.053, 0.05) == 0, "beyond Bc/2 nothing is left")
```

**Line by line.**

- Applied and self-field add on one side of the wire and subtract on the other. The larger one decides.
- With $\mu_0=4\pi\times10^{-7}$, $2\pi/\mu_0=5\times10^6$ A/(T m), a handy number: $I_c[\mathrm A]=5\,a[\mathrm{mm}]\,\Bc[\mathrm{mT}]$.
:::

:::quiz single
A lead wire carries its critical current. You double its radius. What is the new critical current?
- [x] Twice as large
- [ ] Half as large
- [ ] The same
- [ ] Four times as large
> The current runs in the skin, so $I_c$ grows with the circumference.
:::

## 7.2 Above the critical current

What happens just above $I_c$? If the wire turned fully normal, the current would spread evenly. The field inside would then be $\mu_0Ir/2\pi a^2$, less than $\Bc$ near the axis, so the core would have to become superconducting again. Then it would take all the current, and its field would exceed $\Bc$. No simple solution exists.

London's answer: the core goes into an **intermediate state**, a stack of normal and superconducting discs, with the radius of the core adjusting itself so that the field in it is exactly $\Bc$. Outside is a normal shell. The resistance jumps at $I_c$ to half the normal value and then approaches it slowly:

$$\frac R{R_n}=\frac12\left[1+\sqrt{1-\left(\frac{I_c}{I}\right)^2}\right].$$

Measured jumps are somewhat larger, 0.6 to 0.8, because the discs are not as thin as the model assumes.

:::quiz single
Why can't a type I wire be simply normal everywhere at a current slightly above $I_c$?
- [ ] The surface barrier prevents it
- [x] Near the axis the field of an evenly spread current would be below $\Bc$, so that part would superconduct
- [ ] It would need latent heat
- [ ] The normal state has no resistance at low temperature
> With a uniform current the field grows linearly from the axis. In the inner part it is below $\Bc$. The state must be a mixture.
:::

## 7.3 Thin films in a parallel field

Now make the sample small. A film with $d\lesssim\lambda$ in a parallel field excludes only part of the flux. Its diamagnetic energy is smaller, so the field must be raised further before it equals the condensation energy. From the slab of module 3, the average magnetisation is reduced by $1-\frac{2\lambda}d\tanh\frac d{2\lambda}$, so

$$\frac{B_{c\parallel}^2}{\Bc^2}\left(1-\frac{2\lambda}{d}\tanh\frac{d}{2\lambda}\right)=1 .$$

For $d\ll\lambda$ this gives $B_{c\parallel}\approx\sqrt{12}\,\Bc\lambda/d$. A more careful treatment lets the field weaken the order parameter as well (Ginzburg–Landau, module 8). The result is

$$\boxed{\;B_{c\parallel}=\sqrt{24}\,\frac{\lambda}{d}\,\Bc\;}\qquad(d<\sqrt5\,\lambda),$$

and the transition in the field is then **second order**: the order parameter shrinks smoothly to zero. For $d>\sqrt5\lambda$ it stays first order. An aluminium film of 5 nm survives parallel fields of several tesla, hundreds of times $\Bc$. There the limit isn't the orbital motion any more but the electron spin (module 13).

:::quiz multi
Which statements about a film with $d=\lambda/5$ in a parallel field are true?
- [x] Its critical field is far above the bulk value
- [x] Its magnetisation per volume is far below that of a bulk sample
- [ ] Its transition in the field is first order
- [x] The field inside the film is almost the applied field
> The film excludes about $d^2/12\lambda^2=0.3\%$ of the field. It pays little and survives long. Below $d=\sqrt5\lambda$ the transition is second order.
:::

## 7.4 The depairing current

Suppose the self-field is negligible, as in a wire or strip thinner than $\lambda$ and $\xi$. Then the current is limited by its own kinetic energy: when the pairs move too fast, the order parameter collapses. Ginzburg–Landau theory gives

$$J_{\rm dp}=\frac{2\sqrt2}{3\sqrt3}\,\frac{\Bc}{\mu_0\lambda}\approx0.544\,\frac{\Bc}{\mu_0\lambda}.$$

For niobium that is about $2\times10^{12}$ A/m². No superconductor of this material can carry more. Practical wires reach 1 to 10 % of it, because vortices start to move first (module 14). Very narrow strips of aluminium come close.

:::exercise Where does the depairing current come from?
At fixed pair velocity (in scaled units $q$) the order parameter obeys $f^2=1-q^2$, and the current is $j=f^2q$. Write `depairing(n)` that searches $n$ values of $q$ in $[0,1]$ and returns `(q_best, j_max, f2_best)`.

```python starter
import numpy as np

def depairing(n=100001):
    q = np.linspace(0, 1, n)
    i = np.argmax(q)
    return q[i], q[i], 1.0
```

```python solution
import numpy as np

def depairing(n=100001):
    q = np.linspace(0, 1, n)
    f2 = 1 - q**2
    j = f2 * q
    i = np.argmax(j)
    return q[i], j[i], f2[i]
```

```python tests
import numpy as np
q, j, f2 = depairing()
check_close(q, 1 / np.sqrt(3), "best velocity 1/sqrt(3)", tol=2e-5)
check_close(j, 2 / (3 * np.sqrt(3)), "largest current 2/(3 sqrt 3) = 0.385", tol=1e-8)
check_close(f2, 2 / 3, "at the limit the pair density is still 2/3", tol=2e-5)
```

**Line by line.**

- For small $q$ the current grows with velocity as in London's theory. For large $q$ the density falls faster than the velocity rises.
- The maximum lies where a third of the condensate is lost. Beyond it no steady state exists, and the wire jumps to the normal state.
- Multiplying by the unit of current $\sqrt2\Bc/\mu_0\lambda$ gives the factor $\frac{2\sqrt2}{3\sqrt3}$.
:::

:::quiz single
At the depairing limit, how much of the superfluid density is still there (Ginzburg–Landau, thin wire)?
- [ ] One third
- [ ] None
- [x] Two thirds
- [ ] All of it
> $f^2=2/3$ at the maximum of $j=q(1-q^2)$. The collapse comes long before the density reaches zero.
:::

## 7.5 Strips in a perpendicular field

A flat strip or film in a perpendicular field is the opposite case. $N\approx1$, the edges see a strongly enhanced field, and the flux enters at tiny applied fields. The current of a wide strip isn't spread evenly either: it crowds at the edges as $1/\sqrt{(w/2)^2-x^2}$. Rounding the edges or placing magnetic shields nearby raises the critical current.

If $d\ll\lambda$ the screening length is the **Pearl length** $\Lambda=2\lambda^2/d$. Strips narrower than $\Lambda$ carry an even current. Designers of single-photon detectors and quantum circuits use that.

## 7.6 When a normal zone spreads

Above $I_c$ even a small spot with resistance heats itself. If the heating beats the cooling, the spot grows along the wire, typically with 1 to 50 m/s. If not, it shrinks. The balance point defines a **minimum propagating current**. In a type I wire at $I_c$ the whole wire usually switches in one go. The same physics makes a **quench** in a magnet (module 30), and it serves as a switch: a normal zone made by a heater opens the persistent circuit of an MRI magnet.

:::quiz single
Two lead wires have the same total cross-section. A is one wire of radius $a$. B is a bundle of 100 thin wires, far apart from each other. Which carries more current?
- [ ] A
- [x] B, ten times more
- [ ] B, a hundred times more
- [ ] Both the same
> Each thin wire has radius $a/10$ and carries $I_c/10$. A hundred of them carry $10\,I_c$. In a tight bundle the fields of the wires add up and much of this gain is lost.
:::

## This module on one page

- Silsbee: $I_c=2\pi a\Bc/\mu_0$, proportional to the radius.
- Just above $I_c$ a mixed core forms and the resistance jumps to more than half of the normal value.
- Thin film, parallel field: $B_{c\parallel}=\sqrt{24}\,\Bc\lambda/d$, second order for $d<\sqrt5\lambda$.
- Depairing limit: $J_{\rm dp}=0.544\,\Bc/\mu_0\lambda$.
- Perpendicular fields crowd at the edges of a strip.

| Common mistake | Better |
|---|---|
| $I_c\propto$ cross-section | $I_c\propto$ circumference for thick type I wires |
| Bulk $\Bc$ used for thin films | Depends on thickness and direction |
| "Depairing current = practical critical current" | It is an upper bound |

## Challenge questions

**1.** Could Onnes have reached 10 T with thinner lead wires?

:::answer
No. Filaments much thinner than $\lambda$ have a parallel critical field above the bulk value: with $d=5$ nm one could in principle reach a few tesla. But the wires must sit in the field of the whole coil, with every direction present, and such filaments can't be made or cooled in kilometre lengths. The way out was type II materials, found usable only around 1960.
:::

**2.** Why is the transition of a thin film second order although the bulk one is first order?

:::answer
In bulk the field is expelled, and the normal and superconducting minima of the energy are separate: they swap roles at $\Bc$. In a thin film the field is nearly uniform whatever the order parameter does. It only adds a term proportional to $|\psi|^2$. This raises the coefficient of $|\psi|^2$ smoothly through zero, as temperature does.
:::

## Plan your project: critical field against thickness

Minimise the Gibbs energy of a film over a *uniform* order parameter $f$. With fields in units of $\sqrt2\,\Bc$ and lengths in units of $\lambda$, the screening depth is $1/f$, and

$$g(f)=-f^2+\tfrac12f^4+h^2\left[1-\frac{\tanh(fd/2)}{fd/2}\right].$$

Find the field where the superconducting minimum stops being the best, for many thicknesses. See the change from second to first order, and compare with the thin-film formula.

**Plan before you code.** Scan $f$ on a fine grid and compare with $g(0)=0$. The critical field is the largest $h$ with $\min g<0$. Use bisection.

:::answer Full solution with line-by-line explanation
```python
import numpy as np
f = np.linspace(1e-4, 1.0, 4001)

def g(h, d):
    x = f * d / 2
    return -f**2 + 0.5 * f**4 + h**2 * (1 - np.tanh(x) / x)

def critical(d):
    lo, hi = 0.0, 100.0
    for _ in range(60):
        mid = (lo + hi) / 2
        if g(mid, d).min() < -1e-12:            # some f still beats the normal state
            lo = mid
        else:
            hi = mid
    return lo, f[np.argmin(g(lo * (1 - 1e-6), d))]

print("d/lambda   B_parallel/Bc   sqrt(24) lambda/d   f just below   order")
for d in (0.1, 0.5, 1.0, 2.0, 2.2, 2.3, 3.0, 5.0, 20.0, 100.0):
    h, fb = critical(d)
    print(f"{d:7.1f}   {h*np.sqrt(2):11.4f}   {np.sqrt(24)/d:14.4f}   {fb:12.3f}      {'second' if fb < 0.1 else 'first'}")
print("sqrt(5) =", round(np.sqrt(5), 4))
```

The program prints:

```text
d/lambda   B_parallel/Bc   sqrt(24) lambda/d   f just below   order
    0.1       48.9898          48.9898          0.002      second
    0.5        9.7980           9.7980          0.002      second
    1.0        4.8990           4.8990          0.002      second
    2.0        2.4495           2.4495          0.004      second
    2.2        2.2268           2.2268          0.008      second
    2.3        2.1308           2.1300          0.233      first
    3.0        1.7029           1.6330          0.662      first
    5.0        1.3060           0.9798          0.887      first
   20.0        1.0545           0.2449          0.985      first
  100.0        1.0102           0.0490          0.998      first
sqrt(5) = 2.2361
```

**Line by line.**

- The bracket is the reduction factor of module 3, with $\lambda/f$ as the actual screening depth.
- `min() < -1e-12` asks whether any state with $f>0$ lies below the normal state at zero.
- For small $d$ the value of $f$ at the transition is nearly zero: the order parameter fades out. Above $\sqrt5$ it jumps from a finite value.
- For thick films the critical field approaches $\Bc$ from above. The correction is $1+\lambda/d$, since each face lets a layer $\lambda$ of field in.
:::

**Going further.** Let $f$ vary across the film by solving the full Ginzburg–Landau equations. For $d<1.8\,\xi$ the uniform solution is right. What happens for thicker films with large $\kappa$? (Module 12: surface superconductivity and vortices.)

## The research frontier

Films of NbSe₂ only one atomic layer thick survive parallel fields far above the usual spin limit, because their crystal structure pins the electron spins out of the plane ("Ising superconductivity"). And in some films a steady current or field makes the critical current different in the two directions: the **superconducting diode effect**. The edges and vortices of this module often turn out to be part of the explanation.

**Read next.** Module 8: one theory for all these spatial effects.

## Ten books, one chapter

:::merge
all: In thick samples the self-field limits the current. In thin ones the motion of the pairs does.
rose 7:7.1,7.2,7.6; 8:7.3,7.4,7.5 | devotes two chapters to currents and small specimens and explains every step in words.
tinkham 2:7.1,7.2; 4:7.3,7.4 | covers strips and wires, and later the depairing current and films with Ginzburg–Landau theory.
ketterson 12:7.3 | treats the slab for all thicknesses.
poole 5:7.1; 8:7.2 | adds the current-induced intermediate state in detail.
mangin 5:7.2 | includes current-carrying wires.
degennes 6:7.3,7.4 | solves both cases with a constant order parameter.
differ: The factor for the film field is √24 when the order parameter may shrink and √12 when it is held fixed. Older texts sometimes quote the second.
:::

**Further reading on this topic**

:::books
rose | Chapters 7 and 8 | Transport currents and small specimens
tinkham | Chapter 4, sections on thin films and critical currents | The same results from Ginzburg–Landau theory
:::
