---
title: "Ginzburg–Landau Theory"
part: Part III · Ginzburg–Landau Theory
focus: ★★★ Core
time: 9 h
summary: One theory for all effects that vary in space. The complex order parameter; the free energy and its two coefficients; the energy in a magnetic field and gauge symmetry; the two equations and the boundary conditions; the coherence length and the penetration depth; the parameter κ and the critical fields in terms of the two lengths; units; and where the theory is valid. Project - a solver for the one-dimensional equations, tested on the exact profile next to a normal boundary.
tag: Superconductivity described by one complex function in space, with two lengths and one number that matters.
first: 1,2,3,5
---

In 1950, seven years before a microscopic theory existed, Vitaly Ginzburg and Lev Landau guessed one. They treated the superconductor like any other phase transition, with an **order parameter** that is zero in the normal state and grows below $\Tc$. Their stroke of genius was to make it a complex function, something like a wave function for all superconducting electrons together. Most of what we know about vortices, films and surfaces comes from it.

:::start
plain: Imagine a field of wheat. The height of the plants says how strongly each spot superconducts, and the direction in which they lean is the phase. A bend in height or direction costs energy. The theory finds the cheapest landscape.
can: write the free energy and explain every term
can: derive the two characteristic lengths
can: get all critical fields from two lengths
words: order parameter, Ginzburg–Landau theory, Ginzburg–Landau parameter, coherence length, gauge invariance, thermodynamic critical field, upper critical field
:::

## 8.1 The energy without a field

Let $\psi(\mathbf r)=|\psi|\ee^{i\theta}$ be the order parameter, with $|\psi|^2$ proportional to the density of superconducting pairs. Near $\Tc$ it is small, so expand the free energy density. Only even powers are allowed, because the energy can't depend on the overall phase:

$$f_s-f_n=\alpha|\psi|^2+\frac\beta2|\psi|^4,\qquad\alpha(T)=\alpha_0(T-\Tc),\ \beta>0 .$$

Above $\Tc$ the minimum is $\psi=0$. Below, $\alpha<0$ and the minimum moves to

$$|\psi_\infty|^2=\frac{|\alpha|}{\beta},\qquad f_s-f_n=-\frac{\alpha^2}{2\beta}=-\frac{\Bc^2}{2\mu_0}.$$

:::widget gl
:::

So $|\psi|^2$ grows linearly below $\Tc$ and so does $\Bc$. The energy gain is quadratic, which is why the specific heat jumps while the entropy doesn't.

:::quiz single
Why are there no odd powers of $|\psi|$ in the expansion?
- [ ] They are too small to matter
- [x] A term such as $\psi$ or $|\psi|$ would depend on the phase or be non-analytic at $\psi=0$
- [ ] They would make the energy complex
- [ ] They describe the normal state
> The energy must not change under $\psi\to\ee^{i\chi}\psi$ and must be a smooth function of the real and imaginary parts. That leaves powers of $|\psi|^2$.
:::

## 8.2 Gradients and fields

If $\psi$ varies in space, or if there is a vector potential $\mathbf A$, two terms are added:

$$f=f_n+\alpha|\psi|^2+\frac\beta2|\psi|^4+\frac1{2m^*}\Big|\big(-i\hbar\nabla-q\mathbf A\big)\psi\Big|^2+\frac{B^2}{2\mu_0},\qquad q=-2e .$$

The gradient term looks like the kinetic energy of a particle with charge $q$. It has to have this form, because physics may not change when we choose another gauge: under $\mathbf A\to\mathbf A+\nabla\chi$ and $\theta\to\theta+q\chi/\hbar$ it stays the same. Ginzburg and Landau wrote the charge as $e^*$ and thought it was probably $e$. Experiments with flux quanta later showed $2e$.

Splitting $\psi$ into size and phase makes the meaning clear:

$$\frac{\hbar^2}{2m^*}(\nabla|\psi|)^2+\frac{m^*}{2}|\psi|^2v_s^2,\qquad m^*\mathbf v_s=\hbar\nabla\theta-q\mathbf A .$$

The first part punishes changes of the **height**. The second is the kinetic energy of a flow whose velocity is given by the slope of the **phase**.

:::quiz multi
Which changes cost energy in Ginzburg–Landau theory without a field?
- [x] A value of $\lvert\psi\rvert$ different from $\psi_\infty$
- [x] A change of $\lvert\psi\rvert$ from place to place
- [ ] A uniform change of the phase everywhere
- [x] A slope of the phase
> A common rotation of the phase changes nothing. That is the symmetry the superconductor breaks.
:::

## 8.3 The two equations

Demand that the total energy is stationary. Varying $\psi^*$ gives

$$\boxed{\;\alpha\psi+\beta|\psi|^2\psi+\frac1{2m^*}\big(-i\hbar\nabla-q\mathbf A\big)^2\psi=0\;}$$

and varying $\mathbf A$ gives Ampère's law with the current

$$\boxed{\;\mathbf J=\frac{1}{\mu_0}\nabla\times\mathbf B=q|\psi|^2\mathbf v_s=\frac{q|\psi|^2}{m^*}\big(\hbar\nabla\theta-q\mathbf A\big)\;}$$

The first looks like a Schrödinger equation with an extra repulsion $\beta|\psi|^2$. The second, for constant $|\psi|$, is London's equation: take the curl and $\nabla\times\nabla\theta=0$.

At a boundary to vacuum or an insulator no current passes: $\mathbf n\cdot(-i\hbar\nabla-q\mathbf A)\psi=0$. Next to a normal metal pairs leak out and the condition becomes $\mathbf n\cdot(\nabla-iq\mathbf A/\hbar)\psi=-\psi/b$ with a length $b$ (module 21).

:::quiz multi
What does the second equation say?
- [x] A slope of the phase drives a supercurrent even without a field
- [x] A constant $|\psi|$ gives London's equation
- [ ] The current depends on $\nabla\theta$ alone, whatever the gauge
- [x] The current is proportional to the pair density
> Only the combination $\hbar\nabla\theta-q\mathbf A$ is physical. $\nabla\theta$ on its own changes with the gauge.
:::

## 8.4 Two lengths

**Coherence length.** Without a field, write $\psi=\psi_\infty f$. The first equation becomes

$$\xi^2\nabla^2f+f-f^3=0,\qquad \xi(T)=\frac{\hbar}{\sqrt{2m^*|\alpha|}}\propto\frac1{\sqrt{\Tc-T}} .$$

If $f$ is forced to zero at $x=0$ it recovers as

$$f(x)=\tanh\frac{x}{\sqrt2\,\xi}.$$

**Penetration depth.** With $|\psi|=\psi_\infty$ the second equation is London's, with

$$\lambda(T)=\sqrt{\frac{m^*}{\mu_0q^2|\psi_\infty|^2}}\propto\frac1{\sqrt{\Tc-T}} .$$

Both grow without limit at $\Tc$, in the same way. Their ratio is a constant, the **Ginzburg–Landau parameter**

$$\kappa=\frac{\lambda}{\xi}.$$

It's the only number left in the theory once lengths are measured in $\lambda$ and fields in $\Bc$. Everything that distinguishes one superconductor from another near $\Tc$ is in $\kappa$.

:::exercise The recovery of the order parameter
Check numerically that $f=\tanh(x/\sqrt2\xi)$ solves the equation. Write `residual(f, x, xi)` that returns the largest value of $|\xi^2f''+f-f^3|$ at the inner points, with central differences for $f''$.

```python starter
import numpy as np

def residual(f, x, xi):
    h = x[1] - x[0]
    d2 = (f[2:] - f[:-2]) / (2 * h)
    return np.max(abs(xi**2 * d2 + f[1:-1] - f[1:-1] ** 3))
```

```python solution
import numpy as np

def residual(f, x, xi):
    h = x[1] - x[0]
    d2 = (f[2:] - 2 * f[1:-1] + f[:-2]) / h**2
    return np.max(abs(xi**2 * d2 + f[1:-1] - f[1:-1] ** 3))
```

```python tests
import numpy as np
x = np.linspace(0, 10, 4001)
check(residual(np.tanh(x / np.sqrt(2)), x, 1.0) < 1e-5, "tanh(x / sqrt2 xi) solves it")
check(residual(np.tanh(x), x, 1.0) > 0.1, "tanh(x / xi) doesn't")
check(residual(np.tanh(x / np.sqrt(2) / 2), x, 2.0) < 1e-5, "any xi works")
check_close(residual(np.ones(50), np.arange(50.0), 1.0), 0, "the uniform state")
```

**Line by line.**

- The second derivative is $(f_{i+1}-2f_i+f_{i-1})/h^2$. The starter has the first derivative.
- Multiply the equation by $f'$ and integrate once to find the solution on paper: $\xi^2f'^2=\frac12(1-f^2)^2$.
- The $\sqrt2$ is often forgotten. The slope at the wall is $1/\sqrt2\xi$.
:::

:::quiz single
How does $\kappa$ behave as $T\to\Tc$ in Ginzburg–Landau theory?
- [x] It stays constant
- [ ] It changes sign
- [ ] It diverges
- [ ] It goes to zero
> $\lambda$ and $\xi$ both grow as $1/\sqrt{\Tc-T}$, and their ratio is fixed.
:::

## 8.5 Critical fields from two lengths

Put the definitions together and the material constants cancel:

$$\Bc=\frac{\Phi_0}{2\sqrt2\,\pi\,\lambda\xi},\qquad \Phi_0=\frac h{2e}=2.0678\times10^{-15}\ \mathrm{Wb}.$$

The first equation has another important consequence. In a strong field $\psi$ is small, the term $\beta|\psi|^2\psi$ can be dropped, and what remains is the Schrödinger equation of a charge in a magnetic field with "energy" $|\alpha|$. Its lowest level is $\frac12\hbar\omega_c=\hbar|q|B/2m^*$. So the highest field at which superconductivity can appear is

$$\Bctwo=\frac{\Phi_0}{2\pi\xi^2}=\sqrt2\,\kappa\,\Bc .$$

If $\kappa>1/\sqrt2$, then $\Bctwo>\Bc$, and superconductivity can exist in fields above the thermodynamic critical field. If $\kappa<1/\sqrt2$, $\Bctwo$ is the field down to which the normal state can be supercooled. The value $1/\sqrt2$ separates type II from type I. Module 9 derives the same number from the wall energy.

:::exercise From fields to lengths and back
Given measured `Bc` and `Bc2` in tesla, write `lengths(Bc, Bc2)` returning `(lam, xi, kappa, type)` with lengths in metres and type `"I"` or `"II"`. (For type I, `Bc2` is the supercooling field.)

```python starter
import numpy as np
from sc import PHI0

def lengths(Bc, Bc2):
    xi = np.sqrt(PHI0 / Bc2)
    kappa = Bc2 / Bc
    return kappa * xi, xi, kappa, "II" if kappa > 1 else "I"
```

```python solution
import numpy as np
from sc import PHI0

def lengths(Bc, Bc2):
    xi = np.sqrt(PHI0 / (2 * np.pi * Bc2))
    kappa = Bc2 / (np.sqrt(2) * Bc)
    return kappa * xi, xi, kappa, "II" if kappa > 1 / np.sqrt(2) else "I"
```

```python tests
import numpy as np
import sc
lam, xi, k, ty = lengths(0.199, 0.40)
check_close(k, 1.4213, "clean niobium", tol=1e-3); check(ty == "II", "niobium is type II")
check_close(sc.PHI0 / (2 * np.sqrt(2) * np.pi * lam * xi), 0.199, "consistent with the formula for Bc")
check_close(lengths(0.6, 28)[1] * 1e9, 3.43, "Nb3Sn: xi in nm", tol=0.01)
check(lengths(0.0305, 0.006)[3] == "I", "tin, from its supercooling field")
```

**Line by line.**

- $\Bctwo$ gives $\xi$ directly, $\kappa$ comes from the ratio, and $\lambda=\kappa\xi$.
- Two magnetic measurements are enough for both microscopic lengths. That is what makes the theory so useful in the laboratory.
:::

## 8.6 Where the theory holds

Lev Gor'kov showed in 1959 that the Ginzburg–Landau equations follow from BCS theory near $\Tc$, with $\psi$ proportional to the energy gap. Strictly they need:

- $T$ close to $\Tc$, so that $\psi$ is small,
- slow variation, over lengths longer than $\xi_0$,
- fluctuations that can be neglected (module 26).

In practice the equations describe geometry correctly far below $\Tc$, if the measured $\lambda(T)$ and $\xi(T)$ are put in. Numbers then have errors of the order of 10 to 30 %.

In terms of microscopic lengths, close to $\Tc$ with $t=T/\Tc$:

| | clean | dirty |
|---|---|---|
| $\xi(T)$ | $0.74\,\xi_0/\sqrt{1-t}$ | $0.855\sqrt{\xi_0\ell}/\sqrt{1-t}$ |
| $\lambda(T)$ | $\lambda_L(0)/\sqrt{2(1-t)}$ | $\lambda_L(0)\sqrt{\xi_0/1.33\,\ell}/\sqrt{2(1-t)}$ |
| $\kappa$ | $0.96\,\lambda_L(0)/\xi_0$ | $0.715\,\lambda_L(0)/\ell$ |

:::quiz single
A metal has $\lambda_L(0)=34$ nm, $\xi_0=230$ nm and a mean free path of 20 nm. Which type is it?
- [ ] Type I, since $\lambda_L<\xi_0$
- [x] Type II, since $\kappa\approx0.715\times34/20=1.2$
- [ ] Type I, because $\kappa=0.14$
- [ ] It isn't superconducting
> The mean free path is much shorter than $\xi_0$, so the dirty formula applies. The clean metal (tin) has $\kappa=0.14$ and is type I.
:::

## This module on one page

- $f=\alpha|\psi|^2+\frac\beta2|\psi|^4+\frac1{2m^*}|(-i\hbar\nabla-q\mathbf A)\psi|^2+\frac{B^2}{2\mu_0}$, with $q=-2e$.
- Velocity comes from the slope of the phase, energy from bending the size.
- $\xi$ is the healing length of $\psi$, $\lambda$ the depth of the field, and $\kappa=\lambda/\xi$.
- $\Bc=\Phi_0/2\sqrt2\pi\lambda\xi$ and $\Bctwo=\Phi_0/2\pi\xi^2=\sqrt2\kappa\Bc$.
- Type I: $\kappa<1/\sqrt2$. Type II: $\kappa>1/\sqrt2$.

| Common mistake | Better |
|---|---|
| Using $\tanh(x/\xi)$ | $\tanh(x/\sqrt2\xi)$ |
| Comparing $\kappa$ with 1 | The border is $1/\sqrt2=0.707$ |
| Reading physics from $\nabla\theta$ alone | Only $\hbar\nabla\theta-q\mathbf A$ is measurable |

## Challenge questions

**1.** Derive $\Bc=\Phi_0/2\sqrt2\pi\lambda\xi$ from the definitions.

:::answer
$\Bc^2/\mu_0=\alpha^2/\beta=|\alpha|\psi_\infty^2$. Insert $|\alpha|=\hbar^2/2m^*\xi^2$ and $\psi_\infty^2=m^*/\mu_0q^2\lambda^2$: $\Bc^2=\hbar^2/(2q^2\lambda^2\xi^2)$. So $\Bc=\hbar/(\sqrt2\,|q|\lambda\xi)$, and with $\hbar/|q|=\Phi_0/2\pi$ the result follows.
:::

**2.** The mass $m^*$ can be chosen freely. Why doesn't it matter?

:::answer
Rescale $\psi\to c\psi$. The coefficients change as $\alpha/c^2$, $\beta/c^4$, $m^*c^2$ and the energy stays the same. Only combinations such as $\lambda$, $\xi$ and $\Bc$ are measurable, and they don't depend on $c$. The charge is different: it is fixed by the flux quantum.
:::

## Plan your project: a solver for the 1D equations

Write a program that minimises the Ginzburg–Landau energy of a slab in a parallel field, with $f(x)$ and $A(x)$ on a grid. Test it on two exact results: the $\tanh$ profile next to a wall where $f=0$, and London's profile for large $\kappa$ in a weak field.

**Plan before you code.** In units of $\lambda$, $\psi_\infty$ and $\sqrt2\Bc$: $\frac1{\kappa^2}f''=(A^2-1)f+f^3$, $A''=f^2A$, $h=A'$. Newton's method on the two sets of difference equations converges in a few steps.

:::answer Full solution with line-by-line explanation
```python
import numpy as np

def solve(kappa, d, ha, pair_break=False, n=401):
    """Slab of thickness d (units of lambda) in the parallel field ha (units of sqrt2 Bc)."""
    x = np.linspace(-d / 2, d / 2, n)
    h = x[1] - x[0]
    f, A = np.ones(n), ha * x / (1 + d / 2)
    if pair_break:
        f = np.abs(np.tanh(kappa * (x + d / 2))) + 1e-3
    for it in range(60):
        F, J = np.zeros(2 * n), np.zeros((2 * n, 2 * n))
        i = np.arange(1, n - 1)
        # equation for f
        F[i] = (f[i+1] - 2*f[i] + f[i-1]) / (kappa*h)**2 - (A[i]**2 - 1)*f[i] - f[i]**3
        J[i, i+1] = J[i, i-1] = 1 / (kappa*h)**2
        J[i, i] = -2 / (kappa*h)**2 - (A[i]**2 - 1) - 3*f[i]**2
        J[i, n+i] = -2 * A[i] * f[i]
        # equation for A
        F[n+i] = (A[i+1] - 2*A[i] + A[i-1]) / h**2 - f[i]**2 * A[i]
        J[n+i, n+i+1] = J[n+i, n+i-1] = 1 / h**2
        J[n+i, n+i] = -2 / h**2 - f[i]**2
        J[n+i, i] = -2 * f[i] * A[i]
        # boundary conditions (second order, one-sided)
        c = np.array([-3, 4, -1]) / (2 * h)
        if pair_break:
            F[0], J[0, 0] = f[0], 1
        else:
            F[0], J[0, :3] = c @ f[:3], c
        F[n-1], J[n-1, [n-1, n-2, n-3]] = -c @ f[[-1, -2, -3]], -c
        F[n], J[n, n:n+3] = c @ A[:3] - ha, c
        F[2*n-1], J[2*n-1, [2*n-1, 2*n-2, 2*n-3]] = -c @ A[[-1, -2, -3]] - ha, -c
        step = np.linalg.solve(J, -F)
        f, A = f + step[:n], A + step[n:]
        if np.max(abs(step)) < 1e-11:
            break
    return x, f, A, it

x, f, A, it = solve(1.0, 12, 0.0, pair_break=True)
exact = np.tanh((x + 6) / np.sqrt(2))
print(f"wall with f = 0: {it} Newton steps, largest error against tanh {np.max(abs(f-exact)[:300]):.1e}")
x, f, A, it = solve(10.0, 4, 0.05)
B = np.gradient(A, x) / 0.05
print(f"weak field, kappa = 10: error against London {np.max(abs(B - np.cosh(x)/np.cosh(2))[2:-2]):.1e}")
print("order parameter at the surface of a thick slab (type I, kappa = 0.3):")
for ha in (0.2, 0.4, 0.6, 0.7071):
    x, f, A, it = solve(0.3, 30, ha)
    print(f"  Ba/Bc = {ha*np.sqrt(2):.2f}   f(surface) = {f[0]:.4f}   f(centre) = {f[len(f)//2]:.4f}")
```

The program prints:

```text
wall with f = 0: 4 Newton steps, largest error against tanh 2.5e-05
weak field, kappa = 10: error against London 3.6e-04
order parameter at the surface of a thick slab (type I, kappa = 0.3):
  Ba/Bc = 0.28   f(surface) = 0.9965   f(centre) = 1.0000
  Ba/Bc = 0.57   f(surface) = 0.9856   f(centre) = 0.9999
  Ba/Bc = 0.85   f(surface) = 0.9662   f(centre) = 0.9998
  Ba/Bc = 1.00   f(surface) = 0.9514   f(centre) = 0.9998
```

**Line by line.**

- `F` collects how badly each equation is violated, and `J` holds all derivatives. Newton's step solves $J\,\delta=-F$.
- The one-sided formula with weights $-3,4,-1$ keeps second-order accuracy at the edges.
- `pair_break` sets $f=0$ on the left face, like a boundary to a ferromagnet.
- In a weak field with large $\kappa$ the order parameter stays at 1 and the field follows $\cosh x$: London's theory is contained in Ginzburg–Landau.
- For $\kappa=0.3$ the order parameter at the surface drops only by a few per cent even at $\Bc$. A stiff order parameter is typical of type I.
:::

**Going further.** Reuse the solver for module 9: put a normal region on one side and $B=\Bc$.

## The research frontier

Time-dependent Ginzburg–Landau codes on graphics processors now follow thousands of vortices through three-dimensional samples with realistic defects, to design better wires. On the theory side the order parameter of unconventional superconductors has several components, and the free energy gains extra terms that allow half-vortices and spontaneous currents.

**Read next.** Module 9: the single calculation that explains type I and type II.

## Ten books, one chapter

:::merge
all: Free energy with a complex order parameter, two equations, two lengths, and the border at κ = 1/√2.
tinkham 4:8.1,8.2,8.3,8.4,8.5,8.6 | is the model treatment. The two lengths and the critical fields come out in a dozen pages.
degennes 6:8.1,8.2,8.3,8.4 | builds the energy from symmetry and discusses the boundary condition.
annett 4:8.1,8.2,8.3,8.4 | goes slowly from uniform to non-uniform and then to fields.
combescot 6:8.1,8.2,8.3 | gives a modern version with all steps.
poole 6:8.1,8.3,8.4 | solves many special cases.
ketterson 9:8.1,8.2,8.3,8.5 | is compact and covers normalisation.
fossheim 4:8.1; 6:8.4,8.5; 7:8.3 | splits the theory into constant and varying size of ψ.
schrieffer 1:8.1,8.6 | reviews it as a target for the microscopic theory.
mangin 6:8.5 | uses the results without deriving them.
differ: The normalisation of ψ and the mass m*. The definition of the coherence length also differs. A few authors include the √2, so that ψ recovers as tanh(x/ξ).
:::

**Further reading on this topic**

:::books
tinkham | Chapter 4 | The standard treatment
annett | Chapter 4 | The gentlest one
degennes | Chapters 6 and 7 | The theory, then its microscopic basis
:::
