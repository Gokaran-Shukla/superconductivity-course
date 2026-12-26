---
title: "The BCS Ground State"
part: Part V · Microscopic Theory
focus: ★★★ Core
time: 9 h
summary: The wave function of all pairs together. The pairing Hamiltonian; the BCS state and its two amplitudes; mean-field theory and the Bogoliubov transformation; the gap equation at zero temperature and its exponential solution; quasiparticles and their energy; the condensation energy; a fixed phase and an uncertain number of particles; and two bands. Project - solve the reduced BCS problem exactly for a small number of levels and compare with mean-field theory.
tag: Bardeen, Cooper and Schrieffer's wave function, the energy gap, and the excitations above it.
first: 1,2,3,4
---

In February 1957 Robert Schrieffer, a student of John Bardeen, wrote down a wave function on the New York subway. Within weeks the three authors had the energy gap, the critical temperature, the specific heat and the Meissner effect. Few theories have explained so much so fast.

:::start
plain: On a crowded dance floor the couples can't move independently. They must all follow one rhythm, or they bump into each other. The BCS state is the dance in which all electron pairs share one rhythm. Leaving the dance costs a fixed price, the energy gap.
can: write down the BCS state and explain its amplitudes
can: solve the gap equation
can: compute the energy of an excitation
words: BCS state, pairing Hamiltonian, mean field, Bogoliubov transformation, energy gap, gap equation, coherence factors, quasiparticle, condensation energy
:::

## 17.1 The Hamiltonian

Keep only what matters for pairing: electrons with band energy $\xi_k=\epsilon_k-\mu$, and a scattering of pairs $(\mathbf k\up,-\mathbf k\dn)\to(\mathbf k'\up,-\mathbf k'\dn)$:

$$H=\sum_{k\sigma}\xi_k\,c^\dagger_{k\sigma}c_{k\sigma}+\sum_{kk'}V_{kk'}\,c^\dagger_{k'\up}c^\dagger_{-k'\dn}c_{-k\dn}c_{k\up}.$$

All other interactions are thought of as already included in the normal state. With $V_{kk'}=-V$ in the shell $|\xi|<\hbar\omega_D$, each scattering lowers the energy by $V$ if the wave function has the same sign before and after. Fermions like to change sign when exchanged. By using only *pairs* BCS found a state in which every term has the same sign.

## 17.2 The state

$$\ket{\Psi}=\prod_k\left(u_k+v_k\,\ee^{i\varphi}\,c^\dagger_{k\up}c^\dagger_{-k\dn}\right)\ket0,\qquad u_k^2+v_k^2=1 .$$

For every $\mathbf k$ the pair state is empty with amplitude $u_k$ and full with amplitude $v_k\ee^{i\varphi}$. The occupation is $v_k^2$. For the normal metal $v_k^2$ is 1 below and 0 above the Fermi level. In the superconductor the step is smeared over a width of about $2\Delta$, *even at zero temperature*. That costs kinetic energy, but it gives the pairs room to scatter and gain more in return.

Two remarkable features:

- The state is a superposition of different numbers of electrons. The mean number is fixed by $\mu$, and the spread $\sqrt N$ is negligible.
- All pairs have the **same phase** $\varphi$. This is the phase of the macroscopic wave function of module 10. Projecting onto fixed $N$ means averaging over $\varphi$.

:::quiz single
In the BCS ground state at $T=0$, what is the occupation of electron states just above the Fermi level?
- [ ] Undefined
- [x] Finite, about one half right at the Fermi level
- [ ] Exactly zero
- [ ] Exactly one
> $v_k^2=\frac12(1-\xi_k/E_k)$: smeared over a width of about $\Delta$, though the temperature is zero.
:::

## 17.3 Mean field and Bogoliubov

The quickest route to the results: replace the pair operators by their average plus a small fluctuation. Define the **gap**

$$\Delta_k=-\sum_{k'}V_{kk'}\expval{c_{-k'\dn}c_{k'\up}} .$$

The Hamiltonian becomes quadratic, and in the basis $(c_{k\up},c^\dagger_{-k\dn})$ (Nambu) each $\mathbf k$ is a 2×2 problem:

$$H_k=\begin{pmatrix}\xi_k&\Delta_k\\\Delta_k^*&-\xi_k\end{pmatrix}\quad\Rightarrow\quad \boxed{\;E_k=\sqrt{\xi_k^2+|\Delta_k|^2}\;}$$

The new operators $\gamma_{k\up}=u_kc_{k\up}-v_kc^\dagger_{-k\dn}$ mix electrons and holes, with

$$u_k^2=\tfrac12\left(1+\frac{\xi_k}{E_k}\right),\qquad v_k^2=\tfrac12\left(1-\frac{\xi_k}{E_k}\right),\qquad 2u_kv_k=\frac{\Delta}{E_k}.$$

The ground state contains none of them, and each one costs at least $\Delta$: the **energy gap**. Since electrons can be added only one at a time in pairs, breaking a pair makes *two* and costs at least $2\Delta$.

:::widget bcs
:::

:::quiz multi
At the Fermi level ($\xi=0$) of a superconductor at $T=0$,
- [x] $u^2=v^2=\frac12$
- [x] the excitation energy is $\Delta$
- [ ] the pair state is surely occupied
- [x] a quasiparticle has zero average charge
> The charge of a quasiparticle is $u^2-v^2=\xi/E$ in units of $-e$. At the gap edge it's half electron, half hole. Far from the Fermi level it is a normal electron or hole again.
:::

:::exercise Diagonalise one pair state
Write `bogoliubov(xi, delta)` that builds the 2×2 matrix, diagonalises it numerically, and returns `(E, u2, v2)`: the positive energy, and the weights of the electron and hole part in the eigenvector with energy $+E$.

```python starter
import numpy as np

def bogoliubov(xi, delta):
    w, v = np.linalg.eigh(np.array([[xi, delta], [delta, xi]]))
    return w[1], v[0, 1] ** 2, v[1, 1] ** 2
```

```python solution
import numpy as np

def bogoliubov(xi, delta):
    H = np.array([[xi, delta], [np.conj(delta), -xi]], dtype=complex)
    w, v = np.linalg.eigh(H)
    return w[1], abs(v[0, 1]) ** 2, abs(v[1, 1]) ** 2
```

```python tests
import numpy as np
E, u2, v2 = bogoliubov(0.3, 0.4)
check_close(E, 0.5, "E = sqrt(xi^2 + Delta^2)"); check_close(u2, 0.8, "u^2 = (1 + xi/E)/2"); check_close(v2, 0.2, "v^2")
check_close(bogoliubov(0.3, 0.4j)[0], 0.5, "the phase of Delta doesn't change the energy")
check_close(bogoliubov(-5, 0.01)[2], 1, "deep in the sea: a hole", tol=1e-4)
```

**Line by line.**

- The lower right entry is $-\xi$: the second component is a *hole*, whose energy counts backwards. The starter forgets this and gets a splitting $\xi\pm\Delta$, which has no gap.
- `eigh` sorts the eigenvalues, so column 1 belongs to $+E$.
- The matrix has the eigenvalues $\pm E$. The negative one isn't new information: every excitation is counted twice in this form.
:::

## 17.4 The gap equation

Insert the result into the definition of $\Delta$: $\expval{c_{-k\dn}c_{k\up}}=-u_kv_k=-\Delta/2E_k$ at $T=0$. For the constant interaction

$$1=\frac V2\sum_k\frac1{E_k}=N(0)V\int_0^{\hbar\omega_D}\frac{\mathrm d\xi}{\sqrt{\xi^2+\Delta^2}}=N(0)V\,\operatorname{arsinh}\frac{\hbar\omega_D}{\Delta},$$

so that

$$\boxed{\;\Delta_0=\frac{\hbar\omega_D}{\sinh[1/N(0)V]}\approx2\hbar\omega_D\,\ee^{-1/N(0)V}\;}$$

The exponential explains why critical temperatures are so much lower than Debye temperatures, and why they are so hard to predict: a 10 % change of $N(0)V=0.2$ changes $\Delta_0$ by about 60 %.

:::exercise The gap on a real density of states
Write `gap0(g, w, dos)` that solves $\frac1g=\int_{0}^{w}\frac{n(\xi)+n(-\xi)}{2\sqrt{\xi^2+\Delta^2}}\,\mathrm d\xi$ for $\Delta$, where `dos(xi)` is the density of states relative to $N(0)$. Use the substitution $\xi=\Delta\sinh s$, which removes the peak, and bisection.

```python starter
import numpy as np

def gap0(g, w, dos):
    return 2 * w * np.exp(-1 / g)
```

```python solution
import numpy as np

def gap0(g, w, dos):
    def rhs(d):
        s = np.linspace(0, np.arcsinh(w / d), 4001)
        x = d * np.sinh(s)
        y = (dos(x) + dos(-x)) / 2
        return np.sum((y[1:] + y[:-1]) / 2) * (s[1] - s[0])
    lo, hi = 1e-12 * w, 10 * w
    for _ in range(100):
        mid = np.sqrt(lo * hi)
        lo, hi = (mid, hi) if rhs(mid) > 1 / g else (lo, mid)
    return mid
```

```python tests
import numpy as np
flat = lambda x: np.ones_like(x)
check_close(gap0(0.3, 1.0, flat), 1 / np.sinh(1 / 0.3), "flat band: the BCS result", tol=1e-8)
check_close(gap0(1.5, 1.0, flat), 1 / np.sinh(1 / 1.5), "strong coupling, where the exponential formula is off", tol=1e-8)
vh = lambda x: 1 + 0.3 * np.log(1 / (np.abs(x) + 1e-9))
check(gap0(0.3, 1.0, vh) > 2 * gap0(0.3, 1.0, flat), "a van Hove peak at the Fermi level raises the gap")
```

**Line by line.**

- With $\xi=\Delta\sinh s$, $\mathrm d\xi/\sqrt{\xi^2+\Delta^2}=\mathrm ds$. The nasty integrand becomes flat.
- The mean of $n(\xi)$ and $n(-\xi)$ enters: electrons and holes contribute equally.
- Peaks of the density of states near the Fermi level help. This idea is behind many proposals for flat-band and kagome superconductors, though a peak can also favour magnetism or charge order.
:::

:::quiz single
$N(0)V$ rises from 0.20 to 0.25. By what factor does the gap grow?
- [ ] About 1.1
- [ ] About 100
- [ ] 1.25
- [x] About 2.7
> $\ee^{5-4}=\ee=2.72$. The exponential makes the gap very sensitive.
:::

## 17.5 How much energy is gained

Sum the kinetic loss and the pairing gain over all $\mathbf k$:

$$W_n-W_s=\tfrac12N(0)\Delta_0^2=\frac{\Bc(0)^2}{2\mu_0}.$$

Read it as: the fraction $\Delta/E_F$ of the electrons near the surface gains about $\Delta$ each. With $\Delta/E_F\sim10^{-4}$ this explains the tiny energy found in module 5, and it links the microscopic gap to the critical field on a voltmeter-sized scale.

:::quiz single
Two metals have the same gap, and metal B has twice the density of states. How do the critical fields $\Bc(0)$ compare?
- [ ] The same
- [x] B has a larger one by $\sqrt2$
- [ ] B has a larger one by 2
- [ ] B has a smaller one
> $\Bc\propto\Delta\sqrt{N(0)}$.
:::

## 17.6 Two bands

If two groups of electrons with densities $N_1,N_2$ take part, the interaction becomes a matrix, and there are two gaps:

$$\Delta_i=\sum_jV_{ij}N_j\,\Delta_j\,\operatorname{arsinh}\frac{\hbar\omega_D}{|\Delta_j|}.$$

The coupling *between* the bands gives both the same $\Tc$, whatever its sign. If $V_{12}<0$ (repulsive), the gaps have opposite signs. MgB₂ is the textbook case, with gaps of about 7 meV and 2.5 meV. Suhl, Matthias and Walker worked out the theory in 1959, more than 40 years earlier.

## This module on one page

- $\ket\Psi=\prod_k(u_k+v_k\ee^{i\varphi}c^\dagger_{k\up}c^\dagger_{-k\dn})\ket0$. One phase for all.
- $E_k=\sqrt{\xi_k^2+\Delta^2}$. Two excitations cost at least $2\Delta$.
- $\Delta_0=\hbar\omega_D/\sinh[1/N(0)V]$.
- Energy gain $\frac12N(0)\Delta_0^2$.
- Several bands: several gaps, one $\Tc$.

| Common mistake | Better |
|---|---|
| "Electrons in the shell $\hbar\omega_D$ are all paired" | Occupation changes only within about $\Delta$ of the Fermi level |
| "The gap is the binding energy of a pair" | It's a collective quantity and depends on how many others pair |
| Forgetting that $H_k$ counts states twice | Use positive energies only |

## Challenge questions

**1.** Why does a smeared step cost less than it gains?

:::answer
Moving electrons from $-\xi$ to $+\xi$ costs $2\xi$ per electron, summed over a range $\Delta$: about $N(0)\Delta^2$. The interaction energy is $-V\left(\sum u_kv_k\right)^2=-\Delta^2/V$. With $1/V=N(0)\ln(2\hbar\omega_D/\Delta)$ the kinetic cost is $N(0)\Delta^2[\ln(2\hbar\omega_D/\Delta)-\frac12]$. The logarithms cancel, and $-\frac12N(0)\Delta^2$ is left: a small difference of two larger numbers.
:::

**2.** How can a superconductor with a sharp number of electrons (an isolated piece) have a phase?

:::answer
Its *own* phase is then undefined and unmeasurable. Only phase differences between connected pieces are physical, and connecting them lets the number difference fluctuate. The BCS state with a fixed phase is a convenient description that gives right answers up to corrections of order $1/N$.
:::

## Plan your project: is mean-field theory right?

For $L$ doubly degenerate levels the pairing Hamiltonian can be diagonalised exactly, by treating "pair present or absent" as a spin. Compare the exact ground-state energy with BCS mean-field theory for 4 to 12 levels at half filling, and look at the number of particles needed for good agreement.

**Plan before you code.** Basis: bit strings of $L$ levels with $L/2$ pairs. $H=\sum_i2\epsilon_in_i-g\sum_{ij}b_i^\dagger b_j$, where $b^\dagger$ creates a pair. BCS: solve $\frac2g=\sum_i\frac1{E_i}$, with $\mu$ in the middle.

:::answer Full solution with line-by-line explanation
```python
import numpy as np
from itertools import combinations

def exact(L, g):
    """Reduced BCS model: L equally spaced levels, L/2 pairs, level spacing 1."""
    eps = np.arange(L) - (L - 1) / 2
    states = [sum(1 << i for i in c) for c in combinations(range(L), L // 2)]
    index = {s: k for k, s in enumerate(states)}
    H = np.zeros((len(states), len(states)))
    for k, s in enumerate(states):
        occ = [i for i in range(L) if s >> i & 1]
        H[k, k] = sum(2 * eps[i] for i in occ) - g * len(occ)
        for i in occ:
            for j in range(L):
                if not s >> j & 1:
                    H[index[s ^ (1 << i) ^ (1 << j)], k] -= g        # a pair hops from i to j
    return np.linalg.eigvalsh(H)[0]

def bcs(L, g):
    eps = np.arange(L) - (L - 1) / 2
    # the diagonal term -g v^4 is dropped in the simplest theory and added to the energy below
    if g * np.sum(1 / abs(eps)) / 2 <= 1:
        d = 0.0
    else:
        lo, hi = 1e-12, 10 * L * g
        for _ in range(200):
            d = np.sqrt(lo * hi)
            lo, hi = (d, hi) if g * np.sum(1 / np.hypot(eps, d)) / 2 > 1 else (lo, d)
    E = np.hypot(eps, d)
    v2 = (1 - eps / E) / 2
    return np.sum(2 * eps * v2) - (d**2 / g if d else 0) - g * np.sum(v2**2), d

normal = lambda L, g: 2 * np.sum((np.arange(L) - (L - 1) / 2)[: L // 2]) - g * L / 2
print("  L    g    BCS gap   exact gain   BCS gain   share found by BCS")
for L in (4, 8, 12):
    for g in (0.4, 0.8, 1.5):
        e, (b, d) = exact(L, g), bcs(L, g)
        n = normal(L, g)
        print(f"{L:3d}  {g:4.1f}  {d:7.3f}   {n-e:9.4f}   {n-b:9.4f}   {(n-b)/(n-e):10.2f}")
```

The program prints:

```text
  L    g    BCS gap   exact gain   BCS gain   share found by BCS
  4   0.4    0.213      0.2264     -0.0311        -0.14
  4   0.8    1.257      0.9657      0.1342         0.14
  4   1.5    2.799      3.0535      1.5054         0.49
  8   0.4    0.649      0.6417     -0.0371        -0.06
  8   0.8    2.502      3.4098      1.7766         0.52
  8   1.5    5.583     11.8451      8.7992         0.74
 12   0.4    0.991      1.1793      0.1292         0.11
 12   0.8    3.749      7.2813      4.8488         0.67
 12   1.5    8.370     26.3631     21.8174         0.83
```

**Line by line.**

- A basis state is an integer whose bits show which levels hold a pair. `s ^ (1<<i) ^ (1<<j)` moves a pair.
- The energy gain is measured from the filled Fermi sea with the same diagonal term, so the comparison is fair.
- For weak coupling and few levels the simple mean-field state gains nothing, or is even worse than the filled sea (negative share), though the exact state does gain energy. This is the regime of tiny grains.
- With more levels and stronger coupling the share found by BCS grows towards 1. For a real metal, with $10^{20}$ levels, the reduced model is solved *exactly* by the BCS state.
- Richardson found the exact solution for any number of levels in 1963. Nuclear physicists use it for pairing in nuclei.
:::

**Going further.** Compute the parity effect: the energy of an odd number of electrons compared with the average of its even neighbours. How does it approach $\Delta$?

## The research frontier

Mean-field theory needs no apology for aluminium. For strongly correlated materials the attractive and repulsive Hubbard models are studied with quantum Monte Carlo and tensor networks. Recent large calculations find $d$-wave superconductivity in the Hubbard model with next-nearest hopping, in close competition with stripes. Simulators with cold atoms approach the same regime.

**Read next.** Module 18: warm the superconductor up.

## Ten books, one chapter

:::merge
all: One product state with a common phase, a gap equation, and excitations that mix electrons and holes.
tinkham 3:17.1,17.2,17.3,17.4,17.5 | gives both routes, variation and canonical transformation, in the clearest form.
schrieffer 2:17.1,17.2,17.3 | explains why the state was chosen, by the person who found it.
annett 6:17.1,17.2,17.3,17.4 | builds on coherent states and is easy to follow.
degennes 4:17.2,17.4,17.5; 5:17.3 | goes from the variational state to his self-consistent field.
combescot 2:17.2,17.3,17.4,17.5 | spells out every step, including the pair wave function.
ketterson 26:17.2,17.4; 27:17.3; 33:17.6 | separates the ground state, the excitations and the two-band case.
fossheim 4:17.1,17.2,17.3 | stresses the condensate and its broken symmetry.
rose 9:17.2,17.5 | describes the ground state in words and simple graphs.
mangin 8:17.4,17.5 | gives a summary of the main formulas.
poole 7:17.1,17.4,17.6 | states results in several forms, with many limits.
differ: Signs and conjugates in the definition of Δ and of the operators γ. Physical results agree. Mixing formulas from two books usually doesn't work.
:::

**Further reading on this topic**

:::books
tinkham | Chapter 3 | The standard derivation
schrieffer | Chapter 2 | The original way of thinking
combescot | Chapter 2 | Every step written out
:::
