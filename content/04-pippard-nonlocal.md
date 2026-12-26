---
title: "Pippard and the Coherence Length"
part: Part I · Foundations
focus: ★★☆ Important
time: 6 h
summary: The second length of superconductivity. Why the measured penetration depth depends on impurities; nonlocal response in normal metals and superconductors; the Pippard coherence length from the uncertainty principle; the kernel in real and Fourier space; the local and the extreme nonlocal limit; clean and dirty superconductors; and how alloying lengthens λ and shortens ξ. Project - the field profile in a nonlocal superconductor, including the place where it changes sign.
tag: Electrons in a superconductor feel the field over a whole region, not at a point. The size of the region is the coherence length.
first: 1,2,5
---

The London theory has one length, $\lambda$. In 1953 Brian Pippard measured the penetration depth of tin with more and more indium dissolved in it. The critical temperature hardly moved, but $\lambda$ nearly doubled. That doesn't fit London's formula, which contains only density and mass. Pippard concluded that there is a second length.

:::start
plain: If you push on a bowling ball, only the ball at that spot moves. If you push on a mattress, a whole area gives way. Superconducting electrons behave like a mattress. The size of the area that moves together is the coherence length.
can: explain nonlocal response in words
can: estimate the coherence length from Tc
can: predict what impurities do to the two lengths
words: coherence length, nonlocal response, mean free path, clean limit, dirty limit, Pippard limit, kernel
:::

## 4.1 The hint from alloys

Pure tin is $\lambda\approx51$ nm. London's formula with the measured electron density and mass gives $\lambda_L\approx34$ nm. With 3 % indium the measured depth rises to about 90 nm. Since $\Tc$ is nearly the same, the superconducting state itself hasn't changed much. What has changed is the **mean free path** $\ell$, the distance an electron travels between collisions.

So the current must know about $\ell$. A purely local law $\mathbf J(\mathbf r)=-\mathbf A(\mathbf r)/\mu_0\lambda^2$ can't.

:::quiz single
Alloying tin with a little indium changes $\lambda$ a lot and $\Tc$ very little. What is the main reason for the change of $\lambda$?
- [ ] The electron density falls
- [ ] The mass of the electrons doubles
- [x] The mean free path becomes shorter
- [ ] The material becomes a normal metal at the surface
> A few per cent of indium barely affects density or mass, but it shortens the mean free path from micrometres to tens of nanometres.
:::

## 4.2 The coherence length

Pippard used an analogy. In a very pure normal metal an electron collects speed along its whole path between collisions, so the current at a point depends on the field in a region of size $\ell$ around it. In a superconductor, he argued, there must be a region of size $\xi_0$ even without impurities.

Its size follows from the uncertainty principle. Only electrons within about $\kB\Tc$ of the Fermi energy take part in the condensation. Their momentum range is $\Delta p\approx\kB\Tc/v_F$, so they can't be localised better than

$$\xi_0=a\,\frac{\hbar v_F}{\kB\Tc},\qquad a\approx0.15 .$$

Pippard's fit gave 0.15. BCS theory later gave 0.18, with the exact form $\xi_0=\hbar v_F/\pi\Delta_0$. The length is large for a low $\Tc$ and a high Fermi velocity: 1600 nm in aluminium, 230 nm in tin, 38 nm in niobium, and only 1 to 2 nm in the cuprates.

:::exercise Coherence length from basic data
Write `xi0(vF, Tc)` in metres using $\xi_0=\hbar v_F/\pi\Delta_0$ with the BCS gap $\Delta_0=1.764\,\kB\Tc$.

```python starter
from sc import HBAR, KB

def xi0(vF, Tc):
    return 0.15 * HBAR * vF / (KB * Tc)
```

```python solution
import numpy as np
from sc import HBAR, KB, GAP0

def xi0(vF, Tc):
    return HBAR * vF / (np.pi * GAP0 * KB * Tc)
```

```python tests
import numpy as np
from sc import HBAR, KB
check_close(xi0(1.3e6, 1.18) * 1e9, 1518.5, "aluminium: about 1500 nm", tol=2)
check_close(xi0(2e5, 92) * 1e9, 3.0, "YBCO: a few nanometres", tol=0.1)
check_close(xi0(1e6, 5) * KB * 5 / (HBAR * 1e6), 0.1805, "the constant is 0.18, not 0.15", tol=1e-3)
```

**Line by line.**

- `GAP0` in the library is $\pi\ee^{-\gamma}=1.7639$. Then $a=1/(1.7639\,\pi)=0.1805$.
- The Fermi velocity to use is the one of the real bands, already lowered by interactions.
:::

:::quiz single
Metal A has $\Tc=1$ K, metal B 10 K, with equal Fermi velocities. Compare the clean coherence lengths.
- [x] A's is ten times longer
- [ ] B's is ten times longer
- [ ] Equal
- [ ] A's is a hundred times longer
> $\xi_0\propto v_F/\Tc$. A low critical temperature means large pairs.
:::

## 4.3 The nonlocal equation

Pippard replaced London's $\mathbf J=-\mathbf A/\mu_0\lambda_L^2$ by an average over the surroundings:

$$\mathbf J(\mathbf r)=-\frac{3}{4\pi\xi_0\,\mu_0\lambda_L^2}\int\frac{\mathbf R\,[\mathbf R\cdot\mathbf A(\mathbf r')]}{R^4}\,\ee^{-R/\xi}\,\mathrm d^3r',\qquad \mathbf R=\mathbf r-\mathbf r',$$

with a range that is shortened by impurities,

$$\frac1\xi=\frac1{\xi_0}+\frac1\ell .$$

The prefactor contains $\xi_0$ and the exponential contains $\xi$. If $\mathbf A$ varies slowly, the integral gives $4\pi\xi/3$, and $\mathbf J=-\frac{\xi}{\xi_0}\frac{\mathbf A}{\mu_0\lambda_L^2}$: the London form, but weaker by $\xi/\xi_0$. That is the effect of the impurities.

For a wave $\mathbf A\propto\ee^{i\mathbf q\cdot\mathbf r}$ the law becomes a multiplication, $\mu_0\mathbf J(q)=-K(q)\mathbf A(q)$, with the **kernel**

$$K(q)=\frac1{\lambda_L^2}\frac{\xi}{\xi_0}\,\frac{3}{2(q\xi)^3}\Big[(1+q^2\xi^2)\arctan(q\xi)-q\xi\Big].$$

For small $q\xi$ it is constant, which means local. For large $q\xi$ it falls as $1/q$: fields that vary fast are screened badly.

:::exercise Pippard's kernel
Write `kernel(q, lamL, xi0, l)` for the formula above. For very small $q\xi$ the bracket suffers from cancellation, so return the limit $\frac{\xi}{\xi_0\lambda_L^2}(1-\frac{q^2\xi^2}{5})$ there.

```python starter
import numpy as np

def kernel(q, lamL, xi0, l):
    x = q * xi0
    return 1.5 / lamL**2 * ((1 + x**2) * np.arctan(x) - x) / x**3
```

```python solution
import numpy as np

def kernel(q, lamL, xi0, l):
    xi = 1 / (1 / xi0 + 1 / l)
    x = q * xi
    pre = xi / xi0 / lamL**2
    if x < 1e-3:
        return pre * (1 - x**2 / 5)
    return pre * 1.5 * ((1 + x**2) * np.arctan(x) - x) / x**3
```

```python tests
import numpy as np
check_close(kernel(1e-9, 1.0, 5.0, 1e9), 1, "small q, clean: London", tol=1e-6)
check_close(kernel(1e-9, 1.0, 5.0, 5.0), 0.5, "l = xi0 halves the response", tol=1e-6)
q = 1e4
check_close(kernel(q, 1.0, 5.0, 1e12) * q, 3 * np.pi / 4 / 5, "large q: 3 pi / (4 xi0 q)", tol=1e-3)
check_close(kernel(1.0001e-3, 1.0, 1.0, 1e12) / kernel(0.9999e-3, 1.0, 1.0, 1e12), 1, "the two branches join", tol=1e-6)
```

**Line by line.**

- `xi` combines the two lengths like resistors in parallel, so the shorter one wins.
- The series branch avoids subtracting two nearly equal numbers and dividing by $x^3$.
- At large $q$ the limit $3\pi/(4\xi_0q\lambda_L^2)$ contains no mean free path: electrons that see a field changing over a very short distance have no time to collide.
:::

:::quiz single
A field varies in space over a distance much shorter than $\xi$. How strong is the screening response?
- [x] Weaker than London's
- [ ] Zero
- [ ] Stronger than London's
- [ ] Exactly London's
> The kernel falls as $1/q$. Averaging over the coherence volume washes out rapid variations.
:::

## 4.4 Two limits

**Local (London) limit**, $\xi\ll\lambda$. The field varies slowly on the scale of $\xi$. Everything in module 3 holds with

$$\lambda=\lambda_L\sqrt{1+\frac{\xi_0}{\ell}} .$$

This covers type II superconductors, alloys, and every superconductor very close to $\Tc$, where $\lambda$ becomes large.

**Pippard limit**, $\xi_0\gg\lambda$. Only a layer of thickness $\lambda$ carries field, out of a region $\xi_0$ that reacts. The response is weaker by about $\lambda/\xi_0$, so $\lambda^2\approx\lambda_L^2\xi_0/\lambda$, which gives

$$\lambda\approx0.65\,(\lambda_L^2\xi_0)^{1/3}.$$

The number depends on how electrons reflect at the surface: 0.65 for diffuse and 0.58 for mirror-like reflection. For aluminium with $\lambda_L=16$ nm and $\xi_0=1600$ nm it gives about 48 nm, close to the measured 50 nm. London's 16 nm would be wrong by a factor of three.

:::quiz multi
Which statements are correct?
- [x] Pure aluminium at low temperature is in the Pippard limit
- [x] A superconductor becomes local close to $\Tc$
- [ ] In the Pippard limit the penetration depth is shorter than London's value
- [x] Cuprates are local, because their coherence length is tiny
> Nonlocality makes screening weaker, and so $\lambda$ longer than $\lambda_L$. Near $\Tc$ the depth $\lambda(T)$ diverges while $\xi_0$ is fixed, so the local limit is reached.
:::

## 4.5 Clean and dirty superconductors

A superconductor is **clean** if $\ell\gg\xi_0$ and **dirty** if $\ell\ll\xi_0$. In the dirty limit

$$\xi\approx\sqrt{\xi_0\ell}\ \text{(scale of the order parameter)},\qquad\lambda\approx\lambda_L\sqrt{\xi_0/\ell} .$$

Watch the two meanings of the word. Pippard's $\xi$ is the range of the electromagnetic kernel, and in the dirty limit it is $\ell$. The Ginzburg–Landau length $\xi(T)$ of module 8 is the distance over which the *density* of superconducting electrons can change. In the dirty limit it is $\sqrt{\xi_0\ell}$, as for a random walk. The two agree in size only in clean samples at low temperature.

:::widget dirty
:::

Slide the mean free path down and watch the ratio $\kappa=\lambda/\xi$ grow. Every type I superconductor becomes type II if you add enough impurities. This is a practical route to better magnets: niobium with titanium has $\Bctwo\approx14$ T, pure niobium 0.4 T.

:::quiz single
You need a high upper critical field, which grows as $1/\xi^2$. What helps?
- [ ] Growing purer crystals
- [x] Shortening the mean free path with alloying elements
- [ ] Making the wire thicker
- [ ] Raising the temperature
> In the dirty limit $\xi^2\approx\xi_0\ell$, so a shorter $\ell$ gives a larger $\Bctwo$, while $\Tc$ stays nearly unchanged as long as the impurities are not magnetic.
:::

## This module on one page

- The current at one point depends on the field in a region of size $\xi$.
- $\xi_0=\hbar v_F/\pi\Delta_0\approx0.18\,\hbar v_F/\kB\Tc$, and $1/\xi=1/\xi_0+1/\ell$.
- Local limit: $\lambda=\lambda_L\sqrt{1+\xi_0/\ell}$. Pippard limit: $\lambda\approx0.65(\lambda_L^2\xi_0)^{1/3}$.
- Dirt makes $\lambda$ longer and $\xi$ shorter, and pushes towards type II.

| Common mistake | Better |
|---|---|
| Treating $\xi_0$, Pippard's $\xi$ and $\xi_{GL}(T)$ as one length | They answer different questions |
| "Pure samples make the best magnets" | Dirty ones do |
| Using London's formula for pure aluminium | Use the Pippard limit |

## Challenge questions

**1.** Why does the extreme-nonlocal penetration depth contain a cube root?

:::answer
Ampère's law gives $B/\lambda\approx\mu_0J$. The current is London's, reduced by the fraction $\lambda/\xi_0$ of the coherence volume that feels the field: $\mu_0J\approx\frac{\lambda}{\xi_0}\frac{A}{\lambda_L^2}$ with $A\approx B\lambda$. Together $\frac1\lambda=\frac{\lambda^2}{\xi_0\lambda_L^2}$, that is $\lambda^3=\lambda_L^2\xi_0$.
:::

**2.** In the nonlocal case the field inside changes sign at some depth. How can a field come out *reversed*?

:::answer
Electrons deep inside react to the vector potential in the whole region $\xi_0$, which includes the strong field near the surface. They overreact to what the local field would need. The current is then too large, and the field overshoots past zero. The project shows it. The reversed field is only a few per cent of the applied one and was seen directly with low-energy muons in lead and other pure metals.
:::

## Plan your project: a nonlocal field profile

For mirror-like reflection at the surface the problem extends to the full space with a current sheet at $x=0$, and the field is

$$\frac{B(x)}{B_a}=\frac2\pi\int_0^\infty\frac{q\sin(qx)}{q^2+K(q)}\,\mathrm dq .$$

Compute it for aluminium-like and niobium-like numbers, find the effective depth $\lambda=\int_0^\infty B\,\mathrm dx/B_a=\frac2\pi\int_0^\infty\frac{\mathrm dq}{q^2+K(q)}$, compare with the limits, and find the sign change.

**Plan before you code.** The integrand decays only as $1/q$. Subtract the London result $\ee^{-kx}$ with $k^2=K(0)$, whose transform is $q/(q^2+k^2)$. The rest converges fast.

:::answer Full solution with line-by-line explanation
```python
import numpy as np

def K(q, lamL, xi0, l=1e12):
    xi = 1 / (1 / xi0 + 1 / l)
    x = np.maximum(q * xi, 1e-3)
    return xi / xi0 / lamL**2 * 1.5 * ((1 + x**2) * np.arctan(x) - x) / x**3

def integrate(f, q):                              # trapezoid on a non-uniform grid
    return np.sum((f[1:] + f[:-1]) * np.diff(q)) / 2

def profile(x, lamL, xi0, l=1e12):
    q = np.concatenate([[0], np.geomspace(1e-7, 60 / lamL, 60000)])
    k0 = np.sqrt(K(0.0, lamL, xi0, l))
    d = q / (q**2 + K(q, lamL, xi0, l)) - q / (q**2 + k0**2)     # difference to London, falls fast
    B = np.array([np.exp(-k0 * s) + 2 / np.pi * integrate(d * np.sin(q * s), q) for s in x])
    lam = 2 / np.pi * integrate(1 / (q**2 + K(q, lamL, xi0, l)), q) + 2 / np.pi / q[-1]
    return B, lam

print("material   lamL  xi0    lambda   0.58(lamL^2 xi0)^(1/3)   London")
for name, lamL, xi0 in [("Al-like", 16, 1600), ("Sn-like", 34, 230), ("Nb-like", 39, 38)]:
    _, lam = profile([0.0], lamL, xi0)
    print(f"{name:9s} {lamL:5d} {xi0:5d} {lam:8.1f} {0.58*(lamL**2*xi0)**(1/3):15.1f} {lamL:18.1f}   nm")

x = np.linspace(0, 400, 201)
B, lam = profile(x, 16, 1600)
i = np.argmax(B < 0)
print(f"Al-like: field crosses zero at {x[i]:.0f} nm, deepest reversal {100*B.min():.2f} % of Ba at {x[np.argmin(B)]:.0f} nm")
for l in (1e12, 1600, 160, 16):
    print(f"mean free path {l:8.0g} nm   lambda = {profile([0.0], 16, 1600, l)[1]:6.1f} nm   local formula {16*np.sqrt(1+1600/l):6.1f} nm")
```

The program prints:

```text
material   lamL  xi0    lambda   0.58(lamL^2 xi0)^(1/3)   London
Al-like      16  1600     44.3            43.1               16.0   nm
Sn-like      34   230     45.3            37.3               34.0   nm
Nb-like      39    38     40.6            22.4               39.0   nm
Al-like: field crosses zero at 152 nm, deepest reversal -2.98 % of Ba at 218 nm
mean free path    1e+12 nm   lambda =   44.3 nm   local formula   16.0 nm
mean free path    2e+03 nm   lambda =   45.8 nm   local formula   22.6 nm
mean free path    2e+02 nm   lambda =   60.7 nm   local formula   53.1 nm
mean free path    2e+01 nm   lambda =  160.9 nm   local formula  160.8 nm
```

**Line by line.**

- `K` clips $q\xi$ at $10^{-3}$, where the kernel is constant to a part in a million.
- `geomspace` spreads the points evenly in $\log q$, because the integrand has structure at both $1/\xi_0$ and $1/\lambda$.
- `d` is the difference from the London curve, and the London part $\ee^{-k_0x}$ is added back exactly.
- The aluminium-like case is near the Pippard limit for mirror-like reflection (0.58), the niobium-like one is not, and there the limit formula shouldn't be trusted.
- Shortening the mean free path brings the result to the local formula, as section 4.4 says.
:::

**Going further.** Add the temperature: replace $\xi_0$ and $\lambda_L$ by their values at $T$ and find where aluminium becomes local.

## The research frontier

Low-energy muons can be stopped at a chosen depth of a few to a few hundred nanometres, and they report the local field. They have confirmed nonexponential and reversed profiles in clean metals. The same method is now used for the surfaces of accelerator cavities and for superconductors next to magnetic layers, where unusual, even paramagnetic, screening has been reported.

**Read next.** Module 5: what the magnetic field costs, and the thermodynamics of type I.

## Ten books, one chapter

:::merge
all: A second length, the coherence length, is needed to understand impurities and pure low-Tc metals.
tinkham 1:4.2; 3:4.3,4.4 | introduces the length with the uncertainty argument and later derives the kernel from BCS theory.
mangin 3:4.2,4.3,4.4 | has a full chapter with the integral done step by step.
ketterson 3:4.3,4.4 | gives a short, clean derivation of the limits.
rose 6:4.2,4.5 | explains coherence and its dependence on purity in plain language.
degennes 2:4.4 | distinguishes Pippard and London superconductors from the start.
schrieffer 1:4.2,4.3; 8:4.3 | shows how the microscopic kernel reproduces Pippard's guess.
combescot 1:4.3,4.4 | treats the general penetration problem as further reading.
annett 3:4.2 | gives the short version.
differ: The numerical constant (0.15 in Pippard's fit, 0.18 in BCS theory) and the names: "Pippard limit", "anomalous limit" and "nonlocal limit" mean the same.
:::

**Further reading on this topic**

:::books
mangin | Chapter 3 | The nonlocal equations worked out
ketterson | Chapter 3 | Both limits, briefly
tinkham | Sections of Chapter 3 on the penetration depth | From BCS theory to λ and ξ₀
:::
