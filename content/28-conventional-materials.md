---
title: "Conventional Superconductors and Hydrides"
part: Part VII · Materials and Unconventional Superconductors
focus: ★★☆ Important
time: 6 h
summary: The materials in which phonons bind the pairs. Elements and trends across the periodic table; Matthias' rules and what they teach; the A15 compounds and niobium alloys; MgB₂ with its two gaps; other families from Chevrel phases to fullerides and borocarbides; hydrides under pressure, from prediction to H₃S and LaH₁₀; the search for ambient-pressure hydrides; and how to judge a claim. Project - a screening tool with uncertainty for candidate materials.
tag: From mercury to compressed hydrogen compounds: materials whose glue is lattice vibration.
first: 1,2,3,5
---

"Conventional" means that phonons do the pairing, and that Eliashberg theory describes the result. It doesn't mean low: the highest verified transition temperatures of all, around 250 K, belong to conventional superconductors, at pressures found deep inside the Earth.

:::start
plain: Light atoms on stiff springs vibrate fast, and fast vibrations make strong glue. Hydrogen is the lightest atom. That's why the hunt for warm superconductors went to hydrogen-rich compounds squeezed by diamonds.
can: name the main families and their special features
can: explain why MgB₂ has two gaps
can: judge a claim of a new record
words: Matthias rules, A15 compound, two-gap superconductivity, hydride, clathrate, diamond anvil cell, metallic hydrogen, electron–phonon coupling constant
:::

## 28.1 Elements

About 30 elements superconduct at normal pressure. Niobium leads with 9.25 K, followed by technetium (7.8 K) and lead (7.2 K). Magnetic elements, the alkali metals (lithium only at 0.4 mK) and the noble metals don't, at normal pressure. Under pressure, more do: calcium reaches about 25 K or more, sulfur 17 K, lithium 15 to 20 K, titanium 26 K.

Among the transition metals $\Tc$ follows the number of valence electrons per atom, with maxima near 5 and 7 (Matthias). The same curve gives the density of states and the lattice stiffness, which go together: a high density of states at the Fermi level softens the lattice, and both raise $\lambda$.

## 28.2 Matthias' rules

Bernd Matthias discovered more superconductors than anyone else and gave advice to others:

1. High symmetry is good, cubic is best.
2. A high density of electronic states is good.
3. Stay away from oxygen.
4. Stay away from magnetism.
5. Stay away from insulators.
6. Stay away from theorists.

The cuprates broke most of these rules in 1986, the iron-based compounds rule 4, and the hydrides rule 6: they were predicted before they were made.

:::quiz single
Which of the rules still has a clear basis in the theory of phonon-mediated superconductors?
- [ ] Stay away from oxygen
- [x] A high density of states at the Fermi level is good
- [ ] Stay away from theorists
- [ ] Only cubic crystals superconduct well
> $\lambda\propto N(0)\langle I^2\rangle/M\langle\omega^2\rangle$. A large $N(0)$ helps as long as the lattice stays stable and no magnetism appears.
:::

## 28.3 The working materials

- **NbTi** (9.5 K, 14 T): ductile, cheap to draw. All MRI scanners and the LHC dipoles.
- **Nb₃Sn** (18 K, 28 T), an **A15** compound with chains of niobium atoms: brittle, formed by heat treatment after winding. Fields of 10 to 20 T.
- **NbN, NbTiN** (16 K): films for detectors and circuits.
- **Nb₃Ge** (23.2 K) held the record from 1973 to 1986.
- **PbMo₆S₈** (Chevrel phase, 15 K, 60 T), **borocarbides** such as YNi₂B₂C (15 K), where superconductivity meets magnetism in sister compounds, **fullerides** such as K₃C₆₀ and Cs₃C₆₀ (up to 38 K under pressure), where molecular vibrations and electron correlation act together.

## 28.4 Magnesium diboride

MgB₂ had stood in bottles since the 1950s. In 2001 J. Akimitsu's group found that it superconducts at **39 K**. Boron forms honeycomb layers like graphite. Two kinds of electrons cross the Fermi level:

- **σ bands**: strong covalent bonds in the plane, two-dimensional, coupled extremely strongly to one in-plane vibration of boron ($E_{2g}$, about 70 meV). Gap about 7 meV.
- **π bands**: three-dimensional, weakly coupled. Gap about 2.5 meV.

Little scattering between the two keeps the gaps apart. It is the textbook case of the two-band model of module 17, and of anisotropic Eliashberg theory computed from first principles. Metals with covalent bands at the Fermi level have since been a design goal.

:::exercise Two gaps from two couplings
Solve the two-band BCS equations at $T=0$ for $g_{ij}=V_{ij}N_j$: $\Delta_i=\sum_jg_{ij}\Delta_j\operatorname{arsinh}(1/|\Delta_j|)$ with the cut-off as unit. Write `two_gaps(g)` by iteration.

```python starter
import numpy as np

def two_gaps(g):
    g = np.asarray(g, float)
    return 1 / np.sinh(1 / np.diag(g))
```

```python solution
import numpy as np

def two_gaps(g):
    g = np.asarray(g, float)
    d = np.array([0.5, 0.4])
    for _ in range(20000):
        new = g @ (d * np.arcsinh(1 / np.maximum(abs(d), 1e-300)))
        if np.max(abs(new - d)) < 1e-14:
            break
        d = 0.5 * (d + new)
    return d
```

```python tests
import numpy as np
check_close(two_gaps([[0.3, 0], [0, 0.25]]), 1 / np.sinh([1 / 0.3, 4]), "no coupling: two separate superconductors", tol=1e-9)
d = two_gaps([[0.32, 0.03], [0.04, 0.12]])
check(2 < d[0] / d[1] < 6, "MgB2-like: two gaps with a ratio of a few")
check(d[1] > 10 / np.sinh(1 / 0.12), "the weak band owes its gap to the strong one")
```

**Line by line.**

- Damped iteration converges reliably here. Negative $g_{12}$ gives gaps of opposite sign if you start with opposite signs.
- The induced gap in the weak band is many times what it would have on its own.
:::

:::quiz single
Why does MgB₂ have two different gaps?
- [ ] Two crystal phases
- [x] Two groups of electrons couple to the phonons with very different strength
- [ ] Two isotopes
- [ ] Two kinds of magnetic order
> The σ electrons in the boron planes couple strongly, the π electrons weakly.
:::

## 28.5 Hydrides

In 1968 Neil Ashcroft argued that metallic hydrogen should superconduct at high temperature: the lightest nuclei, strong coupling, no inner electrons. It needs around 500 GPa. In 2004 he added that hydrogen in compounds might be "precompressed" by the other atoms. Structure-prediction programs took up the idea:

| Compound | $\Tc$ | Pressure | Year |
|---|---|---|---|
| H₃S | 203 K | 155 GPa | 2015 |
| LaH₁₀ | 250 to 260 K | 170 to 190 GPa | 2019 |
| YH₆ | 220 K | 170 to 200 GPa | 2021 |
| YH₉ | 243 K | 200 GPa | 2021 |
| CaH₆ | 215 K | 170 GPa | 2022 |

In LaH₁₀, YH₆ and CaH₆ hydrogen forms cages (**clathrates**) around the metal atom. The prediction came first in each case. Isotope exchange with deuterium lowers $\Tc$ as expected for phonons.

Other reports haven't lasted. Papers on a carbonaceous sulfur hydride (288 K, 2020) and on nitrogen-doped lutetium hydride (294 K near 1 GPa, 2023) were **retracted**, after others couldn't repeat the results and the data were questioned.

:::exercise Isotope test
For a phonon superconductor $\Tc\propto M^{-\alpha}$. Write `alpha(Tc_H, Tc_D)` for exchanging hydrogen (1.008) by deuterium (2.014).

```python starter
import numpy as np

def alpha(Tc_H, Tc_D):
    return (Tc_H - Tc_D) / Tc_H
```

```python solution
import numpy as np

def alpha(Tc_H, Tc_D):
    return np.log(Tc_H / Tc_D) / np.log(2.014 / 1.008)
```

```python tests
check_close(alpha(200, 200 / (2.014 / 1.008) ** 0.5), 0.5, "the ideal case")
check(0.4 < alpha(250, 180) < 0.55, "values as reported for LaH10 and LaD10")
```

**Line by line.**

- Take logarithms of $\frac{T_H}{T_D}=\left(\frac{M_D}{M_H}\right)^\alpha$.
- Only the hydrogen is exchanged, so $\alpha$ is a partial exponent. A value near 0.5 says that hydrogen vibrations dominate.
:::

:::quiz single
Deuterium replaces hydrogen in a hydride and $\Tc$ falls from 203 K to about 150 K. What does it show?
- [ ] Nothing
- [ ] Deuterium is magnetic
- [x] Vibrations of the hydrogen atoms are involved in the pairing
- [ ] The pressure was wrong
> The exponent is $\ln(203/150)/\ln2\approx0.44$, close to one half.
:::

## 28.6 Down to normal pressure

The new aim is a hydride that survives at low or no pressure, even at a lower $\Tc$. Ternary hydrides are the main hope. Calculations predict candidates between 50 and 160 K, such as Mg₂IrH₆ and its relatives, but the predictions depend strongly on the treatment of zero-point motion, and synthesis has proved difficult. Large computer searches agree on one lesson: among *stable* compounds at normal pressure, high $\lambda$ and high $\omega$ hardly ever meet.

**How to judge a claim.** Ask for zero resistance *and* a drop in the susceptibility. Ask how $\Tc$ shifts in a magnetic field. Look for an isotope effect, the structure at the same pressure, raw data, and independent repetition.

:::quiz multi
A paper reports a sharp resistance drop at 280 K in a new hydride at 20 GPa. What would convince you?
- [x] The drop moves to lower temperature in a magnetic field
- [x] Flux expulsion or trapping measured in the same cell
- [ ] A larger drop in a second measurement of the same sample
- [x] Repetition by an independent group with their own samples
> A contact failure can repeat itself nicely in the same sample. Field dependence, magnetism and independent work rule it out.
:::

## This module on one page

- Conventional: phonons and Eliashberg theory. $\Tc$ from millikelvin to about 250 K.
- High density of states, light atoms and covalent bonds help.
- MgB₂: 39 K, two gaps of about 7 and 2.5 meV.
- Hydrides: 200 to 260 K above 150 GPa, predicted before found.
- Extraordinary claims need several independent tests.

| Common mistake | Better |
|---|---|
| "High-temperature superconductor means cuprate" | Hydrides and MgB₂ are conventional |
| Quoting $\Tc$ without the pressure | Always give both |

## Challenge questions

**1.** Why is lithium, a simple metal, such a poor superconductor at normal pressure?

:::answer
Its electron–phonon coupling at normal pressure is weak ($\lambda\approx0.3$ or less) and the Coulomb repulsion nearly cancels it: $\Tc=0.4$ mK. Pressure changes the electronic structure (more p character), softens some phonons, and $\Tc$ rises to 15 to 20 K near 30 to 50 GPa.
:::

**2.** Doping boron into diamond makes it superconduct near 4 to 11 K. Relate this to MgB₂.

:::answer
Both have holes in strong covalent bonds, hence large coupling to stiff vibrations. In diamond the band is three-dimensional, and its density of states at small doping is low, so $\lambda$ stays small. In MgB₂ the σ band is two-dimensional, with a constant, large density of states even for few holes.
:::

## Plan your project: screening with honest errors

Write a tool that takes $\lambda$, $\omega_{\log}$ and their uncertainties for a list of candidates, and returns $\Tc$ with an error band by random sampling over $\lambda$, $\omega$ and $\mu^*$. Test it on known materials, and rank candidates by the probability that $\Tc$ exceeds 30 K.

**Plan before you code.** Use the full Allen–Dynes formula with the strong-coupling factor $f_1=\left[1+(\lambda/\Lambda_1)^{3/2}\right]^{1/3}$, $\Lambda_1=2.46(1+3.8\mu^*)$. Leave out $f_2$. Typical errors: 10 % in $\lambda$, 5 % in $\omega$, $\mu^*$ uniform in 0.09 to 0.15.

:::answer Full solution with line-by-line explanation
```python
import numpy as np
rng = np.random.default_rng(3)

def tc(lam, wlog, mu):
    d = lam - mu * (1 + 0.62 * lam)
    f1 = (1 + (lam / (2.46 * (1 + 3.8 * mu))) ** 1.5) ** (1 / 3)
    return np.where(d > 0.01, f1 * wlog / 1.2 * np.exp(-1.04 * (1 + lam) / np.maximum(d, 0.01)), 0.0)

def sample(lam, wlog, n=20000, el=0.10, ew=0.05):
    return tc(lam * rng.normal(1, el, n), wlog * rng.normal(1, ew, n), rng.uniform(0.09, 0.15, n))

# rounded literature values of lambda and w_log (K); the last column is the measured Tc (K)
known = [("Al", 0.43, 296, 1.18), ("Sn", 0.72, 99, 3.72), ("Nb", 1.05, 160, 9.25), ("Pb", 1.55, 56, 7.19),
         ("Nb3Sn", 1.8, 125, 18.0), ("H3S, 200 GPa", 2.0, 1300, 190.0)]
print(f"{'material':14s} median   68 % band        measured   inside 95 %?")
for name, lam, w, exp in known:
    s = sample(lam, w)
    a, m, b = np.percentile(s, [16, 50, 84]); lo, hi = np.percentile(s, [2.5, 97.5])
    print(f"{name:14s} {m:6.1f}   {a:6.1f} - {b:6.1f}   {exp:8.2f}   {'yes' if lo <= exp <= hi else 'no'}")

print("\ncandidate        lambda  w_log   median Tc   P(Tc > 30 K)   effect of 10 % more lambda")
for name, lam, w in [("soft, strong", 2.5, 120), ("stiff, weak", 0.6, 700), ("balanced", 1.1, 450), ("hydrogen-rich", 1.4, 900)]:
    s = sample(lam, w)
    r = tc(1.1 * lam, w, 0.12) / tc(lam, w, 0.12)
    print(f"{name:14s} {lam:7.1f} {w:6d} {np.median(s):10.1f} {np.mean(s > 30):13.2f} {100*(r-1):18.0f} %")
```

The program prints:

```text
material       median   68 % band        measured   inside 95 %?
Al                1.2      0.5 -    2.3       1.18   yes
Sn                3.2      2.3 -    4.2       3.72   yes
Nb               11.4      9.2 -   13.7       9.25   yes
Pb                6.7      5.8 -    7.6       7.19   yes
Nb3Sn            17.5     15.4 -   19.6      18.00   yes
H3S, 200 GPa    199.8    177.4 -  222.5     190.00   yes

candidate        lambda  w_log   median Tc   P(Tc > 30 K)   effect of 10 % more lambda
soft, strong       2.5    120       22.1          0.00                  7 %
stiff, weak        0.6    700       13.0          0.00                 36 %
balanced           1.1    450       34.6          0.76                 15 %
hydrogen-rich      1.4    900       96.1          1.00                 12 %
```

**Line by line.**

- `f1` raises $\Tc$ at strong coupling, where the simple formula is too low.
- Sampling carries all three uncertainties through a strongly nonlinear formula, which simple error propagation wouldn't do well.
- For weak-coupling metals the relative band is broad: the exponential magnifies small errors in $\lambda$. For strong coupling the prediction is more robust.
- The tool is a screen, not a proof. It says nothing about whether the compound is stable or can be made, and real MgB₂-like anisotropy is missing.
- Ranking by probability instead of median avoids being misled by a single optimistic number.
:::

**Going further.** Add a penalty for instability: the closer the softest phonon is to zero, the larger the uncertainty of $\lambda$.

## The research frontier

Hundreds of thousands of compounds have been screened with machine-learned potentials and couplings. A group of cage-like and layered candidates with 40 to 80 K at normal pressure awaits synthesis. At the same time tunnelling measurements on H₃S under pressure (Nature, 2025) have shown its energy gap directly: a full gap with $2\Delta\approx60$ meV, and 44 meV with deuterium.

**Read next.** Module 29: superconductors for which phonons aren't enough.

## Ten books, one chapter

:::merge
all: Phonon superconductors form many families, and trends follow the density of states and the phonon spectrum.
poole 2:28.1; 15:28.1,28.3; 17:28.4 | is the reference for data on elements, compounds and alloys.
fossheim 2:28.1,28.2,28.3,28.4; 13:28.4 | gives a well-ordered tour with crystal structures, and a contributed section on newer materials.
schrieffer 4:28.1 | explains what in the electron–ion system favours pairing.
ketterson 33:28.4 | has the two-band theory, before MgB₂ was known.
tinkham 1:28.1 | mentions the materials only in passing.
rose 9:28.1 | discusses which elements superconduct.
differ: All ten books except the recent ones predate the hydrides. For these use the review below, and check later news.
:::

**Further reading on this topic**

:::books
poole | Chapters 15 and 17 | Data
pickard | All | Hydrides, by people who predicted and made them
:::
