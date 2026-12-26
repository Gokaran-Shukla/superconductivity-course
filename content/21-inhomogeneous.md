---
title: "Interfaces, Impurities and Bogoliubov–de Gennes"
part: Part V · Microscopic Theory
focus: ★★☆ Important
time: 9 h
summary: Superconductors that vary in space, seen microscopically. The Bogoliubov–de Gennes equations; Andreev reflection and the BTK theory of contacts; the proximity effect and the minigap; bound states in vortices and junctions; Anderson's theorem and magnetic impurities (Abrikosov–Gor'kov); gapless superconductivity; and the origin of Ginzburg–Landau theory from BCS. Project - a self-consistent lattice calculation of a superconductor–normal metal sandwich.
tag: What happens where a superconductor meets a normal metal, a magnet, an impurity or its own vortex core.
first: 1,2,3,5
---

BCS theory in its first form describes an endless uniform metal. Real life has edges, contacts, impurities and vortices. Pierre-Gilles de Gennes and Nikolai Bogoliubov extended the theory so that the gap may depend on position. The result is a pair of coupled Schrödinger equations that a laptop can solve.

:::start
plain: An electron comes to the border of a superconductor with too little energy to enter alone. It can only enter as half of a couple. So it grabs a partner, and the partner's empty place walks back where the electron came from.
can: write and solve the Bogoliubov–de Gennes equations on a lattice
can: explain Andreev reflection and the doubling of the conductance
can: predict which impurities hurt a superconductor
words: Bogoliubov–de Gennes equations, Andreev reflection, proximity effect, bound state, Anderson theorem, pair breaking, gapless superconductivity, minigap
:::

## 21.1 The equations

Let $u(\mathbf r)$ be the electron part and $v(\mathbf r)$ the hole part of an excitation:

$$\begin{pmatrix}H_e&\Delta(\mathbf r)\\\Delta^*(\mathbf r)&-H_e^*\end{pmatrix}\begin{pmatrix}u_n\\v_n\end{pmatrix}=E_n\begin{pmatrix}u_n\\v_n\end{pmatrix},\qquad H_e=\frac{(-i\hbar\nabla+e\mathbf A)^2}{2m}+U(\mathbf r)-\mu,$$

with the gap determined by the solutions themselves:

$$\Delta(\mathbf r)=g(\mathbf r)\sum_{E_n>0}u_n(\mathbf r)v_n^*(\mathbf r)\left[1-2f(E_n)\right].$$

On a lattice $H_e$ is a hopping matrix, and the whole problem is one matrix of twice the size, solved again and again until $\Delta$ no longer changes. If $U$ is the only thing that varies, note that $\Delta$ (which couples $u$ and $v$) lives where there is attraction, but the *pair amplitude* $\langle\psi\psi\rangle$ leaks into places without any.

:::exercise A ring with a gap
Build the matrix for a ring of `n` sites with hopping $-t$, chemical potential `mu` and uniform gap `d`. Write `bdg_ring(n, t, mu, d)` returning the lowest positive eigenvalue.

```python starter
import numpy as np

def bdg_ring(n, t, mu, d):
    h = -mu * np.eye(n)
    for i in range(n):
        h[i, (i + 1) % n] = h[(i + 1) % n, i] = -t
    H = np.block([[h, d * np.eye(n)], [d * np.eye(n), h]])
    w = np.linalg.eigvalsh(H)
    return w[w > 0][0]
```

```python solution
import numpy as np

def bdg_ring(n, t, mu, d):
    h = -mu * np.eye(n)
    for i in range(n):
        h[i, (i + 1) % n] = h[(i + 1) % n, i] = -t
    H = np.block([[h, d * np.eye(n)], [d * np.eye(n), -h]])
    w = np.linalg.eigvalsh(H)
    return w[w > 0][0]
```

```python tests
import numpy as np
k = 2 * np.pi * np.arange(60) / 60
xi = -2 * np.cos(k) + 0.5
check_close(bdg_ring(60, 1.0, -0.5, 0.2), np.sqrt(xi**2 + 0.04).min(), "matches sqrt(xi^2 + Delta^2)")
check(bdg_ring(200, 1.0, 0.0, 0.3) >= 0.3 - 1e-12, "no state inside the gap")
```

**Line by line.**

- The hole block has the *opposite* sign, $-h$. Without it there is no gap.
- For complex hopping (magnetic field) use $-h^*$.
:::

## 21.2 Andreev reflection

An electron with $E<\Delta$ arrives from a normal metal. It can't enter as a single particle. A. F. Andreev showed in 1964 what happens: it enters *together with a second electron* as a pair, and a **hole** goes back into the metal along the path of the incoming electron. The hole carries positive charge backwards, so the current is that of two electrons: in a clean contact the conductance **doubles**.

Blonder, Tinkham and Klapwijk (BTK) added a barrier of strength $Z$ at the interface. Let $A$ be the probability of Andreev reflection and $B$ that of normal reflection. Then

$$G(V)\propto1+A(eV)-B(eV).$$

For $Z=0$: $A=1$ inside the gap and $G=2$. For large $Z$: tunnelling and the density of states. The transmission of a normal barrier is $1/(1+Z^2)$.

:::widget btk
:::

Andreev reflection needs a partner with opposite spin. In a fully spin-polarised metal there is none, and the conductance goes to zero instead of doubling. This is used to measure spin polarisation.

:::exercise BTK at zero voltage
At $E=0$ the BTK result is $A=\frac{1}{(1+2Z^2)^2}$ and $A+B=1$. Write `zero_bias(Z)` for the conductance divided by the normal one, $(1+A-B)(1+Z^2)$.

```python starter
def zero_bias(Z):
    A = 1 / (1 + Z**2) ** 2
    return 2 * A
```

```python solution
def zero_bias(Z):
    A = 1 / (1 + 2 * Z**2) ** 2
    B = 1 - A
    return (1 + A - B) * (1 + Z**2)
```

```python tests
check_close(zero_bias(0), 2, "clean contact: doubled")
check_close(zero_bias(1), 4 / 9, "Z = 1: suppressed below the normal value")
check(zero_bias(5) < 0.03, "strong barrier: almost no current")
z = [0.01 * i for i in range(200)]; g = [zero_bias(x) for x in z]
check(all(a >= b for a, b in zip(g, g[1:])), "it only falls with Z")
```

**Line by line.**

- Each Andreev process moves two charges, so $1+A-B=2A$ below the gap.
- Compare with normal transmission $\tau=1/(1+Z^2)$: in terms of $\tau$ the zero-bias value is $\frac{2\tau^2}{(2-\tau)^2}$. Pairs need *two* transmissions, hence $\tau^2$.
:::

:::quiz single
An electron with energy below the gap meets a perfectly clean contact. What charge enters the superconductor?
- [ ] $4e$
- [ ] 0
- [x] $2e$
- [ ] $e$
> The electron goes in with a partner, and a hole comes back. This doubles the conductance.
:::

## 21.3 The proximity effect

At a good contact pairs leak into the normal metal. In a dirty metal with diffusion constant $D$ they survive over

$$\xi_N=\sqrt{\frac{\hbar D}{2\pi\kB T}},$$

which can reach micrometres at low temperature. In return, the superconductor is weakened within $\xi$ of the contact, and a thin film loses part of its $\Tc$ (inverse proximity effect). In a ferromagnet the exchange field $h$ dephases the pair, the length shrinks to a few nanometres, and the pair amplitude **oscillates** in sign. This is used to make "π junctions" (module 23).

A normal layer of thickness $L_N$ in good contact acquires a **minigap** of about $\hbar D/L_N^2$ (the Thouless energy) if that is below $\Delta$. In the language of this module, the proximity effect *is* Andreev reflection that stays coherent.

:::quiz single
Why does superconductivity reach much less far into a ferromagnet than into copper?
- [ ] The pairs are charged
- [ ] Ferromagnets have no electrons
- [ ] Ferromagnets are harder
- [x] The exchange field gives the two partners different momenta, and they lose step
> In nanometres the phase difference between the partners reaches $\pi$, and the pair amplitude changes sign and decays.
:::

## 21.4 Bound states

Electron and hole trapped between two superconductors, or inside a vortex core, form standing waves with discrete energies inside the gap:

- **Short junction** with transmission $\tau$ and phase difference $\varphi$: $E=\pm\Delta\sqrt{1-\tau\sin^2(\varphi/2)}$. The derivative $\partial E/\partial\varphi$ gives the Josephson current.
- **Vortex core** (Caroli, de Gennes, Matricon 1964): levels spaced by $\Delta^2/E_F$, usually microkelvin to millikelvin. So the core behaves like a normal metal. In materials with a tiny $E_F$ single levels have been resolved.
- **Magnetic atom** on the surface (Yu, Shiba, Rusinov): a pair of states inside the gap.

:::quiz single
Why does the core of a vortex in niobium look like normal metal although it is only about 40 nm wide?
- [ ] There are no electrons in it
- [x] The bound levels are spaced by $\Delta^2/E_F$, far less than thermal energy, and form a continuum
- [ ] The magnetic field there is above $\Bctwo$
- [ ] The pairs are triplets there
> $(1.5\ \mathrm{meV})^2/5\ \mathrm{eV}\approx0.5\ \mu$eV, or 5 mK. This is the microscopic reason behind the picture of a "normal core".
:::

## 21.5 Which impurities hurt?

**Non-magnetic** impurities don't lower $\Tc$ of an s-wave superconductor much. P. W. Anderson's argument (1959): even in a dirty metal every exact eigenstate has a time-reversed partner with the same energy. Pair those instead of $\mathbf k$ and $-\mathbf k$, and nothing changes in the gap equation.

**Magnetic** impurities break time-reversal symmetry. Abrikosov and Gor'kov (1960) found

$$\ln\frac{\Tc}{T_{c0}}=\Psi\!\left(\frac12\right)-\Psi\!\left(\frac12+\frac{\hbar}{2\pi\kB\Tc\,\tau_s}\right),$$

with the spin-flip rate $1/\tau_s$ in suitable units. $\Tc$ falls linearly at first and reaches zero at $\hbar/\tau_s=\frac{\pi}{2\ee^{\gamma_E}}\kB T_{c0}=0.88\,\kB T_{c0}$. Fractions of a per cent of a rare earth are enough. The same formula covers any pair breaking: magnetic fields (module 13), currents, and *ordinary* impurities in superconductors whose gap changes sign.

Just before the end lies a narrow region of **gapless superconductivity**: the order parameter is finite, there is still a Meissner effect, but the energy gap is zero. So a gap isn't the essence of superconductivity. The order parameter is.

:::quiz multi
Zinc (non-magnetic) replaces 3 % of the copper in YBCO, and $\Tc$ drops by tens of kelvin. What fits this fact?
- [x] A gap that changes sign
- [ ] Anderson's theorem for s-wave pairing
- [x] Abrikosov–Gor'kov-type pair breaking by ordinary scattering
- [ ] The isotope effect
> Scattering from a positive to a negative lobe averages the gap to zero. In a d-wave superconductor every impurity breaks pairs.
:::

## 21.6 Where Ginzburg–Landau comes from

Near $\Tc$ the gap is small and slowly varying. Expanding the self-consistency equation in $\Delta$ and its gradients gives (Gor'kov 1959) exactly the Ginzburg–Landau equation, with

$$\psi\propto\Delta(\mathbf r),\qquad e^*=-2e,\qquad\xi^2(T)=\frac{7\zeta(3)\hbar^2v_F^2}{48\pi^2(\kB\Tc)^2}\,\frac1{1-t}\ \text{(clean)},\qquad\frac{\pi\hbar D}{8\kB\Tc}\,\frac1{1-t}\ \text{(dirty)} .$$

This settled the charge and gave the numbers in the table of module 8. The boundary conditions follow in the same way. For a contact with a normal metal the slope of $\psi$ is finite, for vacuum it is zero.

## This module on one page

- BdG: electron and hole amplitudes coupled by $\Delta(\mathbf r)$, solved self-consistently.
- Andreev: electron in, hole back, pair forward. $G=2$ in a clean contact.
- Proximity: pairs reach $\xi_N=\sqrt{\hbar D/2\pi\kB T}$ into a normal metal, and only nanometres into a ferromagnet.
- Bound states: junctions, cores, magnetic atoms.
- Ordinary dirt is harmless for s-wave. Magnetic dirt breaks pairs, and all dirt does so for sign-changing gaps.

| Common mistake | Better |
|---|---|
| "Gap and order parameter are the same thing" | They differ with pair breaking, and gapless states exist |
| "Andreev reflection reverses only the charge" | It also reverses the velocity: the hole retraces the path |

## Challenge questions

**1.** Why does the hole return along the path of the electron and not bounce like light from a mirror?

:::answer
The pair that enters has total momentum near zero, so the second electron taken from the sea has momentum $-\mathbf k$. Removing it leaves a hole whose group velocity is opposite to that of the incoming electron in all components. A normal mirror reverses only the component perpendicular to the surface.
:::

**2.** A ferromagnet–superconductor contact shows a conductance of 0.6 times the normal value at zero voltage and low $Z$. Estimate the spin polarisation.

:::answer
Only the unpolarised part can Andreev-reflect: $G/G_n\approx2(1-P)$ for $Z=0$. So $P\approx0.7$. With finite $Z$ the value is smaller, since a barrier also lowers the conductance. That's why one fits the full curve.
:::

## Plan your project: a superconductor–normal sandwich

Solve the equations self-consistently for a chain: attraction $g$ on the left half and none on the right. Plot (as numbers) the gap and the pair amplitude, get the local density of states on both sides, and check that the pair amplitude reaches into the normal part.

**Plan before you code.** 1D chain, open ends, `n` = 120. Iterate $\Delta_i=g_iF_i$ with $F_i=\sum_{E>0}u_iv_i\tanh(E/2T)$. In 1D the coherence length is $\hbar v_F/\pi\Delta$, so choose $g$ to have $\Delta\approx0.2t$.

:::answer Full solution with line-by-line explanation
```python
import numpy as np

n, t, mu, T = 160, 1.0, 0.6, 0.01
g = np.where(np.arange(n) < n // 2, 1.6, 0.0)          # attraction only on the left half
h = -mu * np.eye(n) - t * (np.eye(n, k=1) + np.eye(n, k=-1))

def solve(hop=1.0, steps=400):
    H0 = h.copy()
    a, b = n // 2 - 1, n // 2
    H0[a, b] = H0[b, a] = -t * hop                     # strength of the contact
    d = np.where(g > 0, 0.2, 0.0)
    for it in range(steps):
        w, v = np.linalg.eigh(np.block([[H0, np.diag(d)], [np.diag(d), -H0]]))
        p = w > 0
        u, x, e = v[:n, p], v[n:, p], w[p]
        F = (u * x * np.tanh(e / (2 * T))).sum(1)      # pair amplitude
        new = g * F
        if np.max(abs(new - d)) < 1e-7:
            break
        d = 0.5 * d + 0.5 * new
    return d, F, (w, v), it

def ldos(site, E, eig, width=0.012):                   # smoothed local density of states
    w, v = eig
    lor = np.exp(-((E - w) / width) ** 2) / (width * np.sqrt(np.pi))
    return np.sum((v[site] ** 2 + v[n + site] ** 2) * lor)

print("contact   gap deep left   gap at the contact   pair amplitude 1, 10, 30 sites into the normal part")
for hop in (0.0, 0.5, 1.0):
    d, F, eig, it = solve(hop)
    m = lambda i: np.mean(F[i-2:i+3])                  # average over a few sites: 2kF oscillations
    print(f"{hop:5.1f}   {np.mean(d[30:50]):12.4f}   {np.mean(d[74:80]):16.4f}      "
          f"{F[n//2]:10.4f} {m(n//2+10):9.4f} {m(n//2+30):9.4f}")
d, F, eig, it = solve(1.0)
D = np.mean(d[30:50])
print("lowest excitation / gap:", round(eig[0][eig[0] > 0][0] / D, 3), "with the normal layer attached")
for name, s in [("superconductor", range(20, 45)), ("normal part", range(100, 150))]:
    print(f"{name:15s} states at E = 0.6 gap: {np.mean([ldos(i, 0.6*D, eig) for i in s]):.3f},  at E = 1.3 gap: {np.mean([ldos(i, 1.3*D, eig) for i in s]):.3f}")
```

The program prints:

```text
contact   gap deep left   gap at the contact   pair amplitude 1, 10, 30 sites into the normal part
  0.0         0.1708             0.2021          0.0000    0.0000    0.0000
  0.5         0.1707             0.1651          0.0172    0.0041    0.0015
  1.0         0.1707             0.1152          0.0289    0.0088    0.0034
lowest excitation / gap: 0.101 with the normal layer attached
superconductor  states at E = 0.6 gap: 0.001,  at E = 1.3 gap: 0.494
normal part     states at E = 0.6 gap: 0.163,  at E = 1.3 gap: 0.375
```

**Line by line.**

- With `hop = 0` the halves are separate: the pair amplitude in the normal part is zero.
- With contact it is finite far into the normal half, although $\Delta$ is exactly zero there. In a clean metal at low temperature it decays slowly.
- The gap near the contact is reduced: the superconductor pays for the leak.
- In the normal part there are states below $\Delta$: Andreev bound states. The lowest one sits at a finite fraction of the gap. This is the clean version of the minigap.
- Averages over a few sites remove the fast oscillations with wave vector $2k_F$ that every edge creates.
:::

**Going further.** Add an exchange field $h\sigma_z$ on the right half and watch the pair amplitude oscillate in sign.

## The research frontier

A semiconductor wire with strong spin–orbit coupling, a proximity gap and a magnetic field can become a topological superconductor with Majorana states at its ends. Many reports of zero-bias peaks were later explained by ordinary Andreev states. Today's criteria are much stricter, and engineered chains of quantum dots and superconductors ("minimal Kitaev chains") offer cleaner tests.

**Read next.** Module 22: superconductors driven out of balance.

## Ten books, one chapter

:::merge
all: Electron and hole waves coupled by a position-dependent gap describe every non-uniform superconductor.
degennes 5:21.1,21.5; 7:21.3,21.6; 8:21.5 | is the source. The equations, the boundary conditions and gapless superconductivity come from this book.
ketterson 36:21.1; 37:21.1; 38:21.1; 39:21.6; 40:21.1; 42:21.6; 43:21.3; 44:21.3; 45:21.6; 46:21.6; 47:21.2; 48:21.4 | devotes its whole third part to these questions in short chapters.
tinkham 10:21.1,21.2,21.5; 11:21.2 | treats the equations and magnetic perturbations as special topics, and BTK theory in the last chapter.
combescot 4:21.5 | covers impurities within linear response.
poole 12:21.5 | shows pair breaking in the upper critical field.
schrieffer 7:21.5 | develops the Green's functions used for alloys.
differ: The sign and phase of v. In some books the equations contain +Δ, in others −Δ. The spectrum is the same.
:::

**Further reading on this topic**

:::books
degennes | Chapters 5, 7 and 8 | From the inventor
ketterson | Part III | Each case worked out
belzig | First half | Diffusive systems with the Usadel equation
:::
